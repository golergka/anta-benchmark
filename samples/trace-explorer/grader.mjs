// Grade the trace's input ownership, milestone edges, and inspector.
import { labeledInput } from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, failures }) {
  const trace = page.getByRole('region', { name: 'Request trace' })
  const zoom = page.getByRole('slider', { name: 'Zoom' })
  const notes = labeledInput(page, /^Trace notes$/i)
  const expand = page.getByRole('button', { name: 'Expand inspector' })
  const restore = page.getByRole('button', { name: 'Restore inspector' })
  const milestones = page.getByRole('region', { name: 'Milestones' })
  const readout = (text) => page.getByText(text, { exact: true })

  await check('Drag selection continues beyond the trace', async () => {
    const bounds = await trace.boundingBox()
    if (!bounds) return false
    const y = bounds.y + bounds.height / 2
    await page.mouse.move(bounds.x + bounds.width / 4, y)
    await page.mouse.down()
    try {
      await page.mouse.move(bounds.x + bounds.width - 4, y, { steps: 6 })
      await page.mouse.move(bounds.x + bounds.width + 10, y)
    } finally {
      await page.mouse.up()
    }
    return readout('Selected 60–240 ms').isVisible()
  })
  await check(
    'The keyboard-accessible action selects the first 40 ms',
    async () => {
      const action = page.getByRole('button', { name: 'Select first 40 ms' })
      await action.focus()
      await action.press('Enter')
      return readout('Selected 0–40 ms').isVisible()
    },
  )
  await check('Zoom changes the window with the keyboard', async () => {
    await zoom.press('ArrowRight')
    return readout('Window width 120 ms').isVisible()
  })
  await check(
    'The page receives further wheel input at the trace boundary',
    async () => {
      await trace.hover()
      await page.mouse.wheel(0, 160)
      await readout('Window starts at 120 ms').waitFor({
        state: 'visible',
        timeout: 1500,
      })
      const before = await page.evaluate(() => scrollY)
      await page.mouse.wheel(0, 160)
      await page.waitForFunction((offset) => scrollY > offset, before, {
        timeout: 1500,
      })
      return before === 0
    },
  )
  await check('Milestones fade where items are clipped', async () => {
    const hasFade = () =>
      milestones.evaluate((element) =>
        getComputedStyle(element).maskImage.includes('gradient'),
      )
    const measured = await milestones.evaluate(
      (element) => element.scrollWidth > element.clientWidth,
    )
    if (!measured || !(await hasFade())) return false
    const initial = await milestones.evaluate(
      (element) => getComputedStyle(element).maskImage,
    )
    await milestones.evaluate((element) => {
      element.scrollLeft = element.scrollWidth
    })
    await page.waitForFunction(
      () => {
        const row = document.querySelector('[aria-label="Milestones"]')
        return row && row.scrollLeft + row.clientWidth >= row.scrollWidth - 2
      },
      undefined,
      { timeout: 1500 },
    )
    const maskChanged = await milestones.evaluate(
      (element, value) => getComputedStyle(element).maskImage !== value,
      initial,
    )
    return maskChanged && (await hasFade())
  })
  await check(
    'The inspector fills the viewport with the same notes',
    async () => {
      await notes.fill('Check cache duration')
      await expand.click()
      await restore.waitFor({ state: 'visible', timeout: 1500 })
      return notes.evaluate((input) => {
        let node = input
        while (node) {
          const rect = node.getBoundingClientRect()
          if (
            Math.abs(rect.x) <= 2 &&
            Math.abs(rect.y) <= 2 &&
            Math.abs(rect.width - innerWidth) <= 2 &&
            Math.abs(rect.height - innerHeight) <= 2
          )
            return input.value === 'Check cache duration'
          const panelContent =
            node.shadowRoot?.querySelector('[part~="content"]')
          if (panelContent?.matches(':popover-open')) {
            const bounds = panelContent.getBoundingClientRect()
            return (
              Math.abs(bounds.width - innerWidth) <= 2 &&
              Math.abs(bounds.height - innerHeight) <= 2 &&
              input.value === 'Check cache duration'
            )
          }
          node = node.parentElement ?? node.getRootNode().host
        }
        return false
      })
    },
  )
  await check('Escape restores the inspector and keeps its notes', async () => {
    if (!(await restore.isVisible())) return false
    await notes.press('Escape')
    await expand.waitFor({ state: 'visible', timeout: 1500 })
    return (await notes.inputValue()) === 'Check cache duration'
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const capture = page
    .locator('a-capture')
    .and(page.getByRole('region', { name: 'Request trace' }))
  await checkAntaComponent(capture, 'a-capture', 'active trace input surface')
  await requireUse(
    'The trace Capture must own both wheel input and pointer drags.',
    () =>
      capture
        .locator('xpath=self::*[@wheel-capture and @pointer-capture]')
        .count()
        .then((count) => count === 1),
  )
  await checkAntaComponent(
    page.locator('a-slider').and(page.getByRole('slider', { name: 'Zoom' })),
    'a-slider',
    'Zoom control',
  )
  await checkAntaComponent(
    page
      .locator('a-box[fade]')
      .and(page.getByRole('region', { name: 'Milestones' })),
    'a-box',
    'fading Milestones row',
  )
  await checkAntaComponent(
    page
      .locator('a-panel')
      .filter({ has: page.getByRole('button', { name: 'Expand inspector' }) }),
    'a-panel',
    'expandable inspector',
  )
  return failures()
}
