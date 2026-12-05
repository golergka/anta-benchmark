// Grade whether submitted code meets the `Inline calendar` task.

export async function behavior({ page, check, failures }) {
  const calendar = page.locator('a-calendar').filter({ visible: true })
  const preview = page.locator('output')
  await check(
    'initial draft',
    async () => (await preview.textContent()) === '2026-06-10',
  )
  await check('picking a date updates the draft', async () => {
    await calendar.locator('[data-date="2026-06-18"]').click()
    await page.waitForTimeout(100)
    return (await preview.textContent()) === '2026-06-18'
  })
  await check(
    'picked date stays selected',
    async () =>
      (await calendar
        .locator('[data-date="2026-06-18"]')
        .getAttribute('aria-pressed')) === 'true',
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const calendar = page.locator('a-calendar').filter({ visible: true })
  await checkAntaComponent(
    calendar,
    'a-calendar',
    'Anta calendar for inline calendar',
  )
  return failures()
}
