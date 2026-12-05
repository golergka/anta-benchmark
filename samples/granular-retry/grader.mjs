// Grade whether submitted code meets the `Granular retry button` task.

export async function behavior({ page, check, failures }) {
  const button = page.locator('a-button').filter({ hasText: 'Retry' })
  const count = () =>
    page
      .locator('output')
      .textContent()
      .then((value) => Number(value))
  await check('pointer retries', async () => {
    const before = await count()
    await button.click()
    await page.waitForTimeout(100)
    return (await count()) === before + 1
  })
  await check('keyboard retries', async () => {
    const before = await count()
    await button.focus()
    await page.keyboard.press('Enter')
    await page.waitForTimeout(100)
    return (await count()) === before + 1
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const button = page.locator('a-button').filter({ hasText: 'Retry' })
  await checkAntaComponent(button, 'a-button', 'Anta button for granular retry')
  return failures()
}
