// Grade whether submitted code meets the `Granular country Select` task.

export async function behavior({ page, check, failures }) {
  const menu = page
    .locator('a-menu')
    .filter({ has: page.getByText('Canada', { exact: true }) })
  const trigger = menu.locator('xpath=preceding-sibling::*[1]')
  await check('selection updates country', async () => {
    await trigger.click()
    await page.getByText('Canada', { exact: true }).click()
    await page.waitForFunction(
      () => document.querySelector('output')?.textContent === 'ca',
    )
    return true
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const menu = page
    .locator('a-menu')
    .filter({ has: page.getByText('Canada', { exact: true }) })
  await checkAntaComponent(menu, 'a-menu', 'Anta menu for granular select')
  return failures()
}
