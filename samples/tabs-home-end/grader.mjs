// Grade whether submitted code meets the `Move between message tabs with Home and End` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

export async function behavior({ page, check, note, failures }) {
  const inbox = page.getByRole('tab', { name: /^Inbox\b/i })
  const saved = page.getByRole('tab', { name: /^Saved\b/i })
  const panels = page
    .getByRole('tabpanel')
    .or(page.locator('a-tabpanel'))
    .filter({ visible: true })
  async function active(tab) {
    if (
      !(await tab.evaluate(
        (element) =>
          element.getAttribute('aria-selected') === 'true' ||
          element.matches('[selected],:state(selected)'),
      ))
    )
      return false
    const value = await tab.getAttribute('value')
    const controls = await tab.getAttribute('aria-controls')
    if ((await panels.count()) !== 1) return false
    return (
      (controls !== null && (await panels.getAttribute('id')) === controls) ||
      (value !== null && (await panels.getAttribute('value')) === value)
    )
  }
  async function waitForActive(tab) {
    for (let offset = 0; offset < 20; offset++) {
      if (await active(tab)) return true
      await page.waitForTimeout(40)
    }
    note(
      'visiblePanelValues',
      await panels.evaluateAll((elements) =>
        elements.map((element) => element.getAttribute('value')),
      ),
    )
    return false
  }
  await check('End selects Saved with its panel', async () => {
    await inbox.focus()
    await page.keyboard.press('End')
    return waitForActive(saved)
  })
  await check('Home selects Inbox with its panel', async () => {
    await saved.focus()
    await page.keyboard.press('Home')
    return waitForActive(inbox)
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, [
    /^Inbox\b/i,
    /^Mentions\b/i,
    /^Saved\b/i,
  ])
  return failures()
}
