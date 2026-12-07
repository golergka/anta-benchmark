// Grade whether submitted code meets the `Show initials in a circle` task.

import {
  variantLevel,
  chooseNamedOption,
} from '../../runner/browser/prompt-variants.mjs'
import png from '/opt/benchmark/node_modules/pngjs/lib/png-sync.js'
import { optionalTimeout } from '../../runner/browser/interaction.mjs'
import { attachedAndPainted } from '../../runner/browser/locators.mjs'

function findInitials({ text, waitForInitials }) {
  const normalize = (value) => (value ?? '').trim().replace(/\s+/g, '')
  const textContent = (node) =>
    normalize(node instanceof HTMLElement ? node.innerText : node.textContent)
  const painted = (element) => {
    const candidate = element.getBoundingClientRect()
    if (!candidate.width || !candidate.height) return false
    for (
      let node = element;
      node;
      node = node.parentElement ?? node.getRootNode().host
    ) {
      const style = getComputedStyle(node)
      if (style.visibility !== 'visible' || Number(style.opacity) === 0)
        return false
    }
    return true
  }

  const roots = [document]
  const initials = []
  for (const root of roots) {
    for (const node of root.querySelectorAll('*')) {
      if (node.shadowRoot) roots.push(node.shadowRoot)
      if (
        node.matches('title, desc, script, style, template') ||
        !painted(node)
      )
        continue
      if (node.matches('svg text, svg tspan')) {
        const style = getComputedStyle(node)
        const fill = style.fill !== 'none' && Number(style.fillOpacity) !== 0
        const stroke =
          style.stroke !== 'none' && Number(style.strokeOpacity) !== 0
        if (!fill && !stroke) continue
      }
      const exactText =
        textContent(node) === text &&
        !Array.from(node.children).some(
          (child) => textContent(child) === text && painted(child),
        )
      if (exactText) {
        const range = new Range()
        range.selectNodeContents(node)
        const rect = range.getBoundingClientRect()
        if (rect.width && rect.height) initials.push({ node, rect })
      }
      if (
        ['::before', '::after'].some((pseudo) => {
          const style = getComputedStyle(node, pseudo)
          return (
            [JSON.stringify(text), "'" + text + "'"].includes(style.content) &&
            style.display !== 'none' &&
            style.visibility === 'visible' &&
            Number(style.opacity) > 0
          )
        })
      )
        initials.push({ node, rect: node.getBoundingClientRect() })
    }
  }

  const maxSize = 48
  const frames = new Set()
  for (const { node, rect } of initials) {
    for (
      let current = node;
      current;
      current = current.parentElement ?? current.getRootNode().host
    ) {
      const frame = current.getBoundingClientRect()
      if (Math.max(frame.width, frame.height) > maxSize + 1) continue
      if (!frame.width || Math.abs(frame.width - frame.height) > 2) continue
      if (
        rect.left < frame.left - 2 ||
        rect.right > frame.right + 2 ||
        rect.top < frame.top - 2 ||
        rect.bottom > frame.bottom + 2
      )
        continue
      const style = getComputedStyle(current)
      const diameter = Math.min(frame.width, frame.height)
      const roundCorners = [
        style.borderTopLeftRadius,
        style.borderTopRightRadius,
        style.borderBottomLeftRadius,
        style.borderBottomRightRadius,
      ].every((radius) =>
        radius
          .split(/\s+/)
          .every(
            (part) =>
              parseFloat(part) >= (part.endsWith('%') ? 49 : diameter / 2 - 1),
          ),
      )
      const svgCircle =
        current.matches('svg') &&
        Array.from(current.querySelectorAll('circle')).some((circle) => {
          const background = circle.getBoundingClientRect()
          return (
            painted(circle) &&
            getComputedStyle(circle).fill !== 'none' &&
            Math.abs(background.width - frame.width) <= 2 &&
            Math.abs(background.height - frame.height) <= 2
          )
        })
      if (roundCorners || /^circle\(/.test(style.clipPath) || svgCircle) {
        frames.add(current)
        break
      }
    }
  }
  if (waitForInitials && !initials.length) return null
  const box =
    frames.size === 1 ? [...frames][0].getBoundingClientRect().toJSON() : null
  return {
    initials: initials.length > 0,
    circularFrame: frames.size === 1,
    box,
  }
}

export async function behavior({ page, check, failures }) {
  const appearance = await optionalTimeout(
    async () => {
      const handle = await page.waitForFunction(
        findInitials,
        { text: 'JD', waitForInitials: true },
        {
          timeout: 1500,
        },
      )
      return handle.jsonValue()
    },
    { initials: false, circularFrame: false },
  )
  await check('JD is visible', async () => appearance.initials)
  await check(
    'JD is inside one small circle',
    async () => appearance.circularFrame,
  )
  const level = variantLevel()
  const shown = (text) =>
    page
      .getByText(text, { exact: true })
      .filter({ visible: true })
      .first()
      .isVisible()
  if (level === 1 || level === 2) {
    await check(
      'The account row identifies Jamie Doe as Admin',
      async () => (await shown('Jamie Doe')) && (await shown('Admin')),
    )
  }
  if (level >= 1 && level <= 3) {
    await check('The account picture sits beside the name', async () => {
      if (!appearance.box) return false
      const name = await page
        .getByText('Jamie Doe', { exact: true })
        .filter({ visible: true })
        .first()
        .boundingBox()
      if (!name) return false
      const picture = appearance.box
      return (
        name.y < picture.y + picture.height &&
        picture.y < name.y + name.height &&
        (picture.x + picture.width <= name.x + 1 ||
          (level !== 3 && name.x + name.width <= picture.x + 1))
      )
    })
  }
  if (level === 2) {
    await check('Initials fit the requested 30-pixel picture', async () =>
      Boolean(
        appearance.box &&
        Math.abs(appearance.box.width - 30) <= 1 &&
        Math.abs(appearance.box.height - 30) <= 1,
      ),
    )
  }
  if (level === 2) {
    await check('Pale violet picture has darker violet initials', async () => {
      if (!appearance.box) return false
      const { x, y, width, height } = appearance.box
      const shot = png.read(
        await page.screenshot({ clip: { x, y, width, height }, scale: 'css' }),
      )
      let pale = 0
      let dark = 0
      for (let i = 0; i < shot.data.length; i += 4) {
        const [red, green, blue] = shot.data.subarray(i, i + 3)
        if (blue <= green + 4 || red <= green + 1 || blue < red - 20) continue
        if (Math.min(red, green, blue) >= 172) pale++
        else if (green < 145) dark++
      }
      return pale >= shot.width * shot.height * 0.15 && dark >= 3
    })
  }
  if (level === 3) {
    await check(
      'The account menu starts closed and opens both actions',
      async () => {
        if ((await shown('Account settings')) || (await shown('Sign out')))
          return false
        await page
          .getByText('Jamie Doe', { exact: true })
          .or(page.getByRole('button', { name: /Jamie Doe/i }))
          .first()
          .click()
        return (await shown('Account settings')) && (await shown('Sign out'))
      },
    )
  }
  if (level === 4) {
    await check(
      'Switching profiles replaces initials in the same spot',
      async () => {
        await chooseNamedOption(
          page,
          'Robin Lee',
          /profile|user|person|Jamie Doe/i,
        )
        const robin = await page.evaluate(findInitials, { text: 'RL' })
        const jamie = await page.evaluate(findInitials, { text: 'JD' })
        if (
          !robin.box ||
          !appearance.box ||
          jamie.circularFrame ||
          Math.abs(robin.box.x - appearance.box.x) > 2 ||
          Math.abs(robin.box.y - appearance.box.y) > 2
        )
          return false
        await chooseNamedOption(
          page,
          'Jamie Doe',
          /profile|user|person|Robin Lee/i,
        )
        return (await page.evaluate(findInitials, { text: 'JD' })).circularFrame
      },
    )
  }
  if (level === 5) {
    await check(
      'Uploading a photo previews it in the initials spot',
      async () => {
        if (!appearance.box) return false
        const pixels = Buffer.from([255, 0, 255, 255])
        const image = png.write({ width: 1, height: 1, data: pixels })
        await page.locator('input[type=file]').setInputFiles({
          name: 'picture.png',
          mimeType: 'image/png',
          buffer: image,
        })
        const { x, y, width, height } = appearance.box
        return optionalTimeout(async () => {
          await page.waitForFunction(
            () => [...document.images].every((image) => image.complete),
            undefined,
            { timeout: 1000 },
          )
          const shot = png.read(
            await page.screenshot({
              clip: { x, y, width, height },
              scale: 'css',
            }),
          )
          let colored = 0
          for (let i = 0; i < shot.data.length; i += 4) {
            if (
              shot.data[i] > 220 &&
              shot.data[i + 1] < 45 &&
              shot.data[i + 2] > 220
            )
              colored++
          }
          return colored > (shot.width * shot.height) / 4
        }, false)
      },
    )
    await check('Remove photo restores the initials', async () => {
      await chooseNamedOption(page, 'Remove photo')
      return (await page.evaluate(findInitials, { text: 'JD' })).circularFrame
    })
  }
  return failures()
}

export async function use({
  page,
  isAnta,
  requireUse,
  checkAntaComponent,
  failures,
}) {
  const avatars = page
    .locator('a-avatar[name="Jamie Doe"]')
    .filter({ visible: true })
  let installed = false
  let generatedInitials = false
  const candidates = await avatars.all()
  for (const avatar of candidates) {
    if (!(await isAnta(avatar, 'a-avatar'))) continue
    installed = true
    const generated = avatar
      .locator('svg[part~="frame"] text')
      .filter({ hasText: /^JD$/ })
    const inOwnFrame = await avatar.evaluate(
      (element) =>
        element.shadowRoot?.querySelector('svg[part~="frame"] text')
          ?.textContent === 'JD',
    )
    if (inOwnFrame && (await attachedAndPainted(generated)))
      generatedInitials = true
  }
  const implementation =
    !candidates.length || installed
      ? true
      : candidates.length === 1
        ? await checkAntaComponent(
            candidates[0],
            'a-avatar',
            'Anta Jamie Doe avatar',
          )
        : await requireUse(
            `None of the ${candidates.length} Jamie Doe avatars uses the installed Anta implementation.`,
            () => false,
          )
  await Promise.all([
    requireUse(
      'Expected a visible Anta Avatar with name="Jamie Doe".',
      () => candidates.length > 0,
    ),
    implementation,
    requireUse(
      'The Anta avatar must generate visible JD initials inside its own frame.',
      () => !installed || generatedInitials,
    ),
  ])
  return failures()
}
