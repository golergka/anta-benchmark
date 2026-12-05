// Grade whether submitted code meets the `Card header action` task.

export async function behavior({ page, check, failures }) {
  const action = page.getByRole('button', { name: 'View report' })
  await check('report opens', async () => {
    await action.click()
    return page.getByText('Report opened', { exact: true }).isVisible()
  })
  await check('header fits at narrow width', async () => {
    await page.setViewportSize({ width: 320, height: 600 })
    const box = await action.boundingBox()
    return box !== null && box.x >= 0 && box.x + box.width <= 320
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const card = page.locator('a-card').filter({ hasText: 'API health' })
  const title = card.locator('a-card-title')
  const header = card.locator('a-card-header')
  await Promise.all([
    checkAntaComponent(card, 'a-card', 'Anta API health card'),
    requireUse(
      'The card title region must contain API health and Last 24 hours.',
      async () =>
        (await title
          .filter({ hasText: 'API health' })
          .filter({ hasText: 'Last 24 hours' })
          .count()) === 1,
    ),
    requireUse(
      'The card header must contain one View report button.',
      async () =>
        (await header.getByRole('button', { name: 'View report' }).count()) ===
        1,
    ),
  ])
  return failures()
}
