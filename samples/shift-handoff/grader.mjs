// Grade report composition, clipboard content, and independent disclosures.
export async function behavior({ page, check, note, failures }) {
  const refresh = page.getByRole('button', { name: 'Refresh report' })
  const copy = page.getByRole('button', { name: 'Copy handoff' })
  const log = page.getByRole('region', { name: 'Shift log' })
  const noteControl = page
    .locator('a-text > a-button')
    .or(page.getByRole('button', { name: /^(Show more|Show less)$/ }))
    .first()
  const service = page
    .getByRole('button', { name: 'Billing service', exact: true })
    .or(
      page
        .locator('details > summary')
        .filter({ hasText: /^Billing service$/ }),
    )
    .first()
  const details = page.getByText('On call until 08:00', { exact: true })
  const detailsOpen = () =>
    details.evaluateAll((nodes) =>
      nodes.some((element) => {
        if (
          !element.checkVisibility({
            opacityProperty: true,
            visibilityProperty: true,
          })
        )
          return false
        for (
          let node = element;
          node;
          node =
            node.assignedSlot ?? node.parentElement ?? node.getRootNode().host
        ) {
          if (node.inert || node.matches('details:not([open])')) return false
        }
        return true
      }),
    )
  const owner = page.getByRole('button', { name: 'Page owner' })

  await check('The log scrolls independently of report commands', async () => {
    const before = await Promise.all([
      refresh.boundingBox(),
      copy.boundingBox(),
    ])
    const scroll = await log.evaluate((element) => {
      element.scrollTop = element.scrollHeight
      return element.scrollTop
    })
    const after = await Promise.all([refresh.boundingBox(), copy.boundingBox()])
    return (
      scroll > 0 &&
      before.every(
        (box, index) =>
          box && after[index] && Math.abs(box.y - after[index].y) <= 2,
      )
    )
  })
  await check('Copy includes the latest formatted handoff', async () => {
    await page.evaluate(() => {
      window.handoffClipboard = null
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          async write([item]) {
            const read = async (type) => (await item.getType(type)).text()
            window.handoffClipboard = {
              plain: await read('text/plain'),
              html: await read('text/html'),
            }
          },
        },
      })
    })
    await refresh.click()
    await page
      .getByRole('heading', { name: 'Revised handoff 1' })
      .waitFor({ timeout: 1500 })
    await copy.click()
    await page.waitForFunction(
      () => window.handoffClipboard !== null,
      undefined,
      { timeout: 1500 },
    )
    return page.evaluate(() => {
      const { plain, html } = window.handoffClipboard
      const report = new DOMParser().parseFromString(html, 'text/html')
      const has = (selector, text) =>
        Array.from(report.querySelectorAll(selector)).some((node) =>
          node.textContent.includes(text),
        )
      return (
        ['Revised handoff 1', 'Queues reconciled', 'Check 16'].every((text) =>
          plain.includes(text),
        ) &&
        !plain.includes('Morning handoff') &&
        has('h1, h2, h3, h4, h5, h6, strong, b', 'Revised handoff 1') &&
        has('em, i, [style*="font-style"]', 'Queues reconciled')
      )
    })
  })
  await check('The note expands and returns to a clipped preview', async () => {
    const preview = page
      .getByText(/^Most traffic stayed on the primary route/)
      .first()
    const height = () =>
      preview.evaluate((element) => element.getBoundingClientRect().height)
    await noteControl.waitFor({ timeout: 1500 })
    const folded = await height()
    const waitForHeight = async (matches) => {
      for (let attempt = 0; attempt < 15; attempt++) {
        const current = await height()
        if (matches(current)) return current
        await page.waitForTimeout(30)
      }
      return height()
    }
    await noteControl.click()
    const opened = await waitForHeight((value) => value > folded + 4)
    await noteControl.click()
    const closed = await waitForHeight((value) => Math.abs(value - folded) < 3)
    note('previewHeights', { folded, opened, closed })
    return opened > folded + 4 && Math.abs(closed - folded) < 3
  })
  await check(
    'Paging the owner does not change the open service details',
    async () => {
      if (await detailsOpen()) return false
      await owner.click()
      if (
        !(await page
          .getByRole('status')
          .getByText('Billing owner paged')
          .isVisible()) ||
        (await detailsOpen())
      )
        return false
      await service.click()
      if (!(await detailsOpen())) return false
      await owner.click()
      if (!(await detailsOpen())) return false
      await service.click()
      return !(await detailsOpen())
    },
  )
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const report = page
    .locator('a-card')
    .filter({ has: page.getByRole('heading', { name: 'Operations report' }) })
  const coverage = page
    .locator('a-card')
    .filter({ has: page.getByRole('heading', { name: 'Overnight coverage' }) })
  await checkAntaComponent(report, 'a-card', 'Operations report surface')
  await checkAntaComponent(coverage, 'a-card', 'Overnight coverage surface')
  await requireUse(
    'The report heading and Refresh report must share an Anta Card header.',
    () =>
      report
        .locator('a-card-header')
        .filter({
          has: page.getByRole('heading', { name: 'Operations report' }),
        })
        .filter({ has: page.getByRole('button', { name: 'Refresh report' }) })
        .count()
        .then((count) => count === 1),
  )
  await requireUse('The Shift log must be in the report body.', () =>
    report
      .locator('a-card-body')
      .getByRole('region', { name: 'Shift log', exact: true })
      .or(
        report
          .locator('a-card-body')
          .and(page.getByRole('region', { name: 'Shift log', exact: true })),
      )
      .count()
      .then((count) => count === 1),
  )
  await checkAntaComponent(
    report
      .locator('a-card-footer a-button')
      .filter({ has: page.getByText('Copy handoff', { exact: true }) })
      .locator('a-copy'),
    'a-copy',
    'formatted copy control in the report footer',
  )
  await checkAntaComponent(
    page
      .locator('a-text[expandable][collapsible]')
      .filter({ hasText: 'Most traffic stayed on the primary route' })
      .filter({ visible: true }),
    'a-text',
    'expandable shift note',
  )
  await checkAntaComponent(
    page.locator('a-expander').filter({
      has: page.getByRole('button', { name: 'Billing service', exact: true }),
    }),
    'a-expander',
    'Billing service disclosure',
  )
  return failures()
}
