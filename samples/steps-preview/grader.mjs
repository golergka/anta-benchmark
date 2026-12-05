// Grade whether submitted code meets the `Setup phase preview` task.

import { waitForVisible } from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const phase = (name) => page.getByRole('tab', { name, exact: true })
  const outsideTabs = page.locator(':not([role="tablist"], [role="tablist"] *)')
  const showsPhase = async (name) => {
    const preview = page
      .getByText(new RegExp(`^(?:Selected phase:\\s*)?${name}$`, 'i'))
      .and(outsideTabs)
      .filter({ visible: true })
      .first()
    await waitForVisible(preview)
    return (
      (await preview.isVisible()) &&
      (await phase(name).evaluate(
        (tab) =>
          tab.selected === true || tab.getAttribute('aria-selected') === 'true',
      ))
    )
  }
  await check('starts at details', () => showsPhase('Details'))
  await check('review updates preview', async () => {
    await phase('Review').click()
    return showsPhase('Review')
  })
  await check('finish updates preview', async () => {
    await phase('Finish').click()
    return showsPhase('Finish')
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const phase = (name) => page.getByRole('tab', { name, exact: true })
  const tabs = page.locator('a-tabs').filter({ has: phase('Details') })
  await checkAntaComponent(tabs, 'a-tabs', 'Anta tabs for steps preview')
  return failures()
}
