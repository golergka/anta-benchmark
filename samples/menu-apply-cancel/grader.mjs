// Grade whether submitted code meets the `Apply a menu filter with Cancel` task.

import { checkTriggeredMenu } from '../../runner/browser/control-ownership.mjs'

import { labeledInput } from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, failures }) {
  const menu = page
    .getByRole('menu')
    .or(page.locator('a-menu'))
    .filter({ visible: true })
  const field = labeledInput(page, /^Keyword$/i)
  const summary = page.locator('output')
  const trigger = page.getByRole('button', { name: 'Filters', exact: true })
  const recent = menu
    .getByText('Recent', { exact: true })
    .filter({ visible: true })
  await check('opens the menu with existing presets', async () => {
    await trigger.click()
    await recent.waitFor({ state: 'visible' })
    return await recent.isVisible()
  })
  await check('Apply updates the summary', async () => {
    await field.fill('canyon')
    await page.waitForTimeout(100)
    await page.getByRole('button', { name: 'Apply', exact: true }).click()
    await page.waitForTimeout(100)
    return (await summary.textContent()).trim() === 'Keyword: canyon'
  })
  await check(
    'Apply dismisses the menu',
    async () => !(await field.isVisible()),
  )
  await check('existing preset still applies and closes', async () => {
    if (!(await recent.isVisible())) await trigger.click()
    await recent.click()
    await page.waitForTimeout(100)
    return (
      (await summary.textContent()).trim() === 'Recent' &&
      !(await recent.isVisible())
    )
  })
  await check('All preset still applies and closes', async () => {
    await trigger.click()
    const all = menu.getByText('All', { exact: true }).filter({ visible: true })
    await all.click()
    await page.waitForTimeout(100)
    return (
      (await summary.textContent()).trim() === 'All' && !(await all.isVisible())
    )
  })
  await check('Cancel closes without changing the filter', async () => {
    await trigger.click()
    const cancel = page.getByRole('button', { name: 'Cancel', exact: true })
    await cancel.waitFor({ state: 'visible' })
    await cancel.click()
    await page.waitForTimeout(100)
    return (
      !(await cancel.isVisible()) &&
      (await summary.textContent()).trim() === 'All'
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTriggeredMenu(
    page,
    checkAntaComponent,
    page.getByRole('button', { name: /^Filters$/i }),
    page.getByText('Recent', { exact: true }),
    'Anta menu for menu apply cancel',
  )
  return failures()
}
