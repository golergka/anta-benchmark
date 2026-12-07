// Check incident navigation and peer views and their Anta implementations.
export async function behavior({ page, check, failures, reload }) {
  const nav = page.getByRole('navigation').filter({
    has: page.locator('[aria-current="page"]').filter({ hasText: 'INC-184' }),
  })
  await check('location links and current item', async () => {
    return (
      (await nav
        .locator('a[href]')
        .filter({ hasText: 'Operations' })
        .isVisible()) &&
      (await nav
        .locator('a[href]')
        .filter({ hasText: 'Payments' })
        .isVisible()) &&
      (await nav.locator('a[href]').filter({ hasText: 'EU' }).isVisible()) &&
      (await nav
        .locator('[aria-current="page"]')
        .filter({ hasText: 'INC-184' })
        .count()) > 0
    )
  })
  await check('views switch and preserve URL', async () => {
    const path = new URL(page.url()).pathname
    await page.getByRole('tab', { name: 'Events' }).click()
    await page
      .getByRole('heading', { name: 'Events' })
      .waitFor({ state: 'visible' })
    return (
      new URL(page.url()).pathname === path &&
      (await page.getByRole('heading', { name: 'Events' }).isVisible()) &&
      new URL(page.url()).searchParams.get('view') === 'events'
    )
  })
  await check('keyboard moves between views', async () => {
    await page.getByRole('tab', { name: 'Events' }).focus()
    await page.keyboard.press('ArrowRight')
    await page
      .getByRole('heading', { name: 'Notes' })
      .waitFor({ state: 'visible' })
    return (
      (await page.getByRole('heading', { name: 'Notes' }).isVisible()) &&
      (await page
        .getByRole('tab', { name: 'Notes' })
        .evaluate((el) => el === document.activeElement))
    )
  })
  await check('narrow location exposes middle links', async () => {
    await page.setViewportSize({ width: 400, height: 800 })
    await nav.getByRole('button', { name: /more/i }).click()
    return (
      (await nav
        .getByText('Payments', { exact: true })
        .filter({ visible: true })
        .count()) > 0 &&
      (await nav
        .getByText('EU', { exact: true })
        .filter({ visible: true })
        .count()) > 0
    )
  })
  await check('ancestor link opens its destination', async () => {
    await page.setViewportSize({ width: 1200, height: 800 })
    // Start the desktop navigation independently of the preceding open More menu.
    await reload()
    const link = nav.locator('a[href]').filter({ hasText: 'Operations' })
    await link.waitFor({ state: 'visible' })
    await link.click()
    await page.waitForURL((url) => url.pathname === '/operations', {
      waitUntil: 'commit',
      timeout: 10000,
    })
    await page
      .getByRole('heading', { name: 'Operations', exact: true })
      .waitFor({ state: 'visible', timeout: 10000 })
    return page.getByText('Operations overview').isVisible()
  })
  return failures()
}
export async function use({
  page,
  checkAntaComponent,
  isAntaStyle,
  requireUse,
  failures,
}) {
  await requireUse('Expected Anta location navigation', () =>
    isAntaStyle(
      page
        .locator('a-breadcrumbs')
        .and(page.getByRole('navigation'))
        .filter({
          has: page
            .locator('[aria-current="page"]')
            .filter({ hasText: 'INC-184' }),
        }),
      'a-breadcrumbs',
    ),
  )
  await checkAntaComponent(
    page
      .locator('a-tabs')
      .filter({ has: page.getByRole('tab', { name: 'Summary' }) }),
    'a-tabs',
    'Anta incident views',
  )
  await checkAntaComponent(
    page
      .locator('a-tabpanel')
      .filter({ has: page.getByRole('heading', { name: 'Summary' }) }),
    'a-tabpanel',
    'Anta view panel',
  )
  await requireUse('Expected Anta incident title', () =>
    isAntaStyle(
      page.getByRole('main').getByRole('heading', { level: 1 }),
      'a-title',
    ),
  )
  return failures()
}
