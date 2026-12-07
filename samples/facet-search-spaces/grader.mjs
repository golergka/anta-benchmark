// Grade whether submitted code meets the `Team filter search` task.

import { parseSubmittedJson } from '../../runner/browser/submission-data.mjs'

export async function behavior({ page, check, failures }) {
  const output = page.locator('output')
  const root = page
    .locator(':is(a-button, button, [role="button"]) + a-menu')
    .first()
  let dialog = root
  let search = page.getByRole('textbox', { name: 'Filter all facets' })
  await check('prefix matches Alpha', async () => {
    await root.locator('xpath=preceding-sibling::*[1]').click()
    if (!(await search.isVisible())) {
      await root.getByRole('menuitem', { name: 'Team', exact: true }).click()
      dialog = page
        .getByRole('dialog', { name: 'Team options' })
        .filter({ visible: true })
      search = dialog.getByRole('textbox', { name: 'Filter Team' })
    }
    await search.fill('al')
    return await dialog.getByText('Alpha', { exact: true }).isVisible()
  })
  await check('non-prefix text does not match', async () => {
    await search.fill('lph')
    return !(await dialog.getByText('Alpha', { exact: true }).isVisible())
  })
  await check('surrounding spaces do not change matches', async () => {
    await search.fill('  al  ')
    return await dialog.getByText('Alpha', { exact: true }).isVisible()
  })
  await check('selection updates filters', async () => {
    await search.fill('al')
    await dialog.getByText('Alpha', { exact: true }).click()
    await page.waitForTimeout(100)
    return (
      parseSubmittedJson(await output.textContent(), null)?.team === 'alpha'
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const root = page
    .locator(':is(a-button, button, [role="button"]) + a-menu')
    .first()
  await checkAntaComponent(root, 'a-menu', 'Anta menu for facet search spaces')
  return failures()
}
