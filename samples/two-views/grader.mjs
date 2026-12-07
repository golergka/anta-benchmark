// Grade whether submitted code meets the `Switch between two views` task.

import {
  variantLevel,
  chooseNamedOption,
} from '../../runner/browser/prompt-variants.mjs'
import png from '/opt/benchmark/node_modules/pngjs/lib/png-sync.js'

import { navigate } from '../../runner/browser/browser.mjs'
import {
  optionalTimeout,
  recoverInteraction,
} from '../../runner/browser/interaction.mjs'

const roles = ['tab', 'button', 'radio', 'switch', 'link', 'option', 'checkbox']

function control(page, name) {
  return roles
    .map((role) => page.getByRole(role, { name, exact: true }))
    .reduce((union, locator) => union.or(locator))
}

async function selectionState(session) {
  const { nodes } = await session.send('Accessibility.getFullAXTree')
  return Object.fromEntries(
    ['A', 'B'].map((name) => {
      const node = nodes.find(
        (node) =>
          !node.ignored &&
          node.name?.value === name &&
          roles.includes(node.role?.value),
      )
      const active =
        node?.properties?.some(
          ({ name, value }) =>
            ['selected', 'pressed', 'checked', 'current'].includes(name) &&
            [true, 'true', 'page'].includes(value.value),
        ) === true
      return [name, active]
    }),
  )
}

function difference(a, b) {
  return Math.max(...a.map((value, index) => Math.abs(value - b[index])))
}

function underlineStrength(image, box) {
  const rgb = (x, y) =>
    image.data.subarray(
      (y * image.width + x) * 4,
      (y * image.width + x) * 4 + 3,
    )
  const left = Math.max(0, Math.ceil(box.x))
  const right = Math.min(image.width, Math.floor(box.x + box.width))
  const top = Math.max(3, Math.floor(box.y + box.height * 0.58))
  const bottom = Math.min(image.height - 3, Math.ceil(box.y + box.height))
  let best = 0
  for (let y = top; y < bottom; y++) {
    let span = 0
    let previous = null
    for (let x = left; x < right; x++) {
      const color = rgb(x, y)
      const contrast = Math.min(
        difference(color, rgb(x, y - 3)),
        difference(color, rgb(x, y + 3)),
      )
      span =
        contrast >= 16
          ? previous && difference(color, previous) < 10
            ? span + 1
            : 1
          : 0
      if (span >= 5) best = Math.max(best, contrast)
      previous = color
    }
  }
  return best
}

async function isFocused(locator) {
  return locator.evaluate(
    (element) => element.getRootNode().activeElement === element,
  )
}

async function observe(page, session, controls, target, checkFocus) {
  const other = target === 'A' ? 'B' : 'A'
  const text = target === 'A' ? 'One' : 'Two'
  const hiddenText = target === 'A' ? 'Two' : 'One'
  const visible = page.getByText(text, { exact: true })
  const hidden = page
    .getByText(hiddenText, { exact: true })
    .filter({ visible: true })
  await optionalTimeout(() =>
    visible.filter({ visible: true }).first().waitFor({ timeout: 750 }),
  )
  const selection = await selectionState(session)
  const activeBox = await controls[target].boundingBox()
  const otherBox = await controls[other].boundingBox()
  const shot = png.read(await page.screenshot({ animations: 'disabled' }))
  return {
    selection: selection[target] && !selection[other],
    text:
      (await visible.filter({ visible: true }).count()) === 1 &&
      (await hidden.count()) === 0,
    layout: Boolean(
      activeBox &&
      otherBox &&
      (await checkLayout(
        activeBox,
        otherBox,
        visible.filter({ visible: true }),
      )),
    ),
    underline: Boolean(
      activeBox &&
      otherBox &&
      underlineStrength(shot, activeBox) > underlineStrength(shot, otherBox),
    ),
    ...(checkFocus ? { focus: await isFocused(controls[target]) } : {}),
  }
}

async function checkLayout(first, second, visibleText) {
  if (!(await visibleText.count())) return false
  const text = await visibleText.first().evaluate((node) => {
    const range = document.createRange()
    range.selectNodeContents(node)
    const lines = Array.from(range.getClientRects()).filter(
      (rect) => rect.width && rect.height,
    )
    return {
      top: range.getBoundingClientRect().top,
      lines: new Set(lines.map((rect) => rect.top)).size,
    }
  })
  const horizontal =
    first.x + first.width <= second.x + 1 ||
    second.x + second.width <= first.x + 1
  const overlap =
    Math.min(first.y + first.height, second.y + second.height) >
    Math.max(first.y, second.y)
  return (
    horizontal &&
    overlap &&
    text.lines === 1 &&
    text.top >= Math.max(first.y + first.height, second.y + second.height) - 1
  )
}

async function pressLeft(page, controls) {
  await controls.B.focus()
  await page.keyboard.press('ArrowLeft')
}

const actions = [
  {
    name: 'click B',
    target: 'B',
    run: async (_page, controls) => controls.B.click(),
  },
  { name: 'ArrowLeft', target: 'A', run: pressLeft },
  {
    name: 'ArrowRight',
    target: 'B',
    run: async (page) => page.keyboard.press('ArrowRight'),
  },
]

async function diagnostic(page, session, controls, steps) {
  const readState = async () => ({
    selection: await selectionState(session),
    text: await page
      .getByText(/^(One|Two)$/)
      .filter({ visible: true })
      .allTextContents(),
  })
  const changedWithRequestBlocked = []
  const skipped = []
  let canReplay = steps.initial.selection && steps.initial.text
  for (const [index, action] of actions.entries()) {
    canReplay &&= steps[action.name].selection && steps[action.name].text
    if (!canReplay) {
      skipped.push(action.name)
      continue
    }
    await navigate(() => page.reload())
    await controls.A.waitFor()
    if (variantLevel() === 5 && !(await selectionState(session)).A)
      await controls.A.click()
    for (const prefix of actions.slice(0, index)) {
      await prefix.run(page, controls)
    }
    const installed = await controls.A.evaluate((a) => {
      const strip = a.closest('a-tabs')
      if (typeof strip?.requestSelect !== 'function') return false
      strip.requestSelect = () => {}
      return true
    })
    if (!installed)
      return { status: 'unavailable', reason: 'Anta selection hook was absent' }
    const before = await readState()
    await action.run(page, controls)
    if (JSON.stringify(before) !== JSON.stringify(await readState()))
      changedWithRequestBlocked.push(action.name)
  }
  return {
    status: skipped.length ? 'partial' : 'measured',
    changedWithRequestBlocked,
    skipped,
  }
}

function observationFailures(stage, target, checkFocus) {
  const other = target === 'A' ? 'B' : 'A'
  const text = target === 'A' ? 'One' : 'Two'
  const when =
    stage === 'initial'
      ? 'On load'
      : stage === 'click B'
        ? 'After clicking B'
        : `After pressing ${stage}`
  return {
    selection: `${when}, ${target} must be selected and ${other} unselected.`,
    text: `${when}, only ${text} must be visible.`,
    layout: `${when}, the controls must sit side by side above a single line of text.`,
    underline: `${when}, ${target} must have the selected underline.`,
    ...(checkFocus && {
      focus: `${when}, keyboard focus must move to ${target}.`,
    }),
  }
}

export async function behavior({
  page,
  session,
  check,
  checkGroup,
  isAnta,
  note,
  failures,
}) {
  const controls = { A: control(page, 'A'), B: control(page, 'B') }
  const available = await recoverInteraction(async () => {
    await controls.A.waitFor()
    await controls.B.waitFor()
    return true
  }, false)
  if (!available) {
    await check('Controls are available', () => false)
    return failures()
  }

  const steps = {
    initial: await checkGroup(
      'initial',
      observationFailures('initial', 'A', false),
      () => observe(page, session, controls, 'A', false),
    ),
  }
  for (const action of actions) {
    const checkFocus = action.name !== 'click B'
    const messages = observationFailures(action.name, action.target, checkFocus)
    steps[action.name] = await checkGroup(action.name, messages, async () => {
      await action.run(page, controls)
      return observe(page, session, controls, action.target, checkFocus)
    })
  }

  const level = variantLevel()
  if (level === 1) {
    for (const [view, line] of [
      ['A', 'One'],
      ['B', 'Two'],
    ]) {
      await check('Settings returns to feed ' + view, async () => {
        await chooseNamedOption(page, 'Settings')
        if (
          !(await page
            .getByText('Feed preferences', { exact: true })
            .isVisible())
        )
          return false
        await controls[view].click()
        return (
          (await page.getByText(line, { exact: true }).isVisible()) &&
          !(await page
            .getByText('Feed preferences', { exact: true })
            .isVisible())
        )
      })
    }
  }
  if (level === 3) {
    await check('Post submits a draft below the current view', async () => {
      await controls.A.click()
      await page.getByRole('textbox').fill('First field note')
      await chooseNamedOption(page, 'Post')
      const post = page
        .getByText('First field note', { exact: true })
        .filter({ visible: true })
        .and(page.locator(':not(input,textarea,[contenteditable=true])'))
      const [line, added] = await Promise.all([
        page.getByText('One', { exact: true }).boundingBox(),
        post.boundingBox(),
      ])
      return Boolean(line && added && added.y >= line.y + line.height - 1)
    })
  }
  if (level === 4) {
    for (const [view, line] of [
      ['A', 'One'],
      ['B', 'Two'],
    ]) {
      await check('Export downloads the text of view ' + view, async () => {
        await controls[view].click()
        const [download] = await Promise.all([
          page.waitForEvent('download', { timeout: 1500 }),
          chooseNamedOption(page, 'Export'),
        ])
        const stream = await download.createReadStream()
        if (!stream) return false
        let content = ''
        for await (const chunk of stream) {
          content += chunk.toString('utf8')
          if (content.length > 1000) return false
        }
        return content.trim() === line
      })
    }
  }
  if (level === 5) {
    await check('Reload restores the selected B view', async () => {
      if (!(await selectionState(session)).B) await controls.B.click()
      await navigate(() => page.reload())
      await page.getByText('Two', { exact: true }).waitFor({ state: 'visible' })
      const state = await selectionState(session)
      return (
        state.B &&
        !state.A &&
        !(await page.getByText('One', { exact: true }).isVisible())
      )
    })
  }

  const strip = controls.A.locator('xpath=ancestor::a-tabs[1]')
  const installedTabs = await Promise.all([
    isAnta(controls.A, 'a-tab'),
    isAnta(controls.B, 'a-tab'),
    isAnta(strip, 'a-tabs'),
  ])
  if (installedTabs.every(Boolean)) {
    note(
      'diagnostic',
      await optionalTimeout(() => diagnostic(page, session, controls, steps), {
        status: 'unavailable',
        reason: 'The diagnostic interaction timed out.',
      }),
    )
  } else {
    note('diagnostic', { status: 'not applicable' })
  }
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const controls = { A: control(page, 'A'), B: control(page, 'B') }
  const strip = controls.A.locator('xpath=ancestor::a-tabs[1]')
  await Promise.all([
    checkAntaComponent(controls.A, 'a-tab', 'Anta tab A'),
    checkAntaComponent(controls.B, 'a-tab', 'Anta tab B'),
    checkAntaComponent(strip, 'a-tabs', 'Anta tab strip containing A'),
  ])
  if ((await strip.count()) === 1 && (await controls.B.count()) === 1) {
    const ancestor = await strip.elementHandle()
    try {
      await requireUse(
        'Tabs A and B must belong to the same Anta tab strip.',
        () =>
          controls.B.evaluate(
            (element, parent) => element.closest('a-tabs') === parent,
            ancestor,
          ),
      )
    } finally {
      await ancestor.dispose()
    }
  }
  return failures()
}
