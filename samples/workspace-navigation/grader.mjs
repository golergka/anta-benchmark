// Grade workspace hierarchy, heading semantics, and account access.

export async function behavior({ page, check, failures }) {
  await check('Roadmap is the current page', () =>
    page
      .locator('[aria-current="page"]')
      .filter({ hasText: 'Roadmap' })
      .count()
      .then((n) => n === 1),
  )
  await check(
    'Page and section headings have correct ranks',
    async () =>
      (await page
        .getByRole('heading', { name: 'Roadmap', level: 1 })
        .count()) === 1 &&
      (await page
        .getByRole('heading', { name: 'Recent activity', level: 2 })
        .count()) === 1,
  )
  await check('Folded ancestors are reachable by keyboard', async () => {
    const more = page.getByRole('button', { name: /more breadcrumb/i })
    await more.focus()
    await page.keyboard.press('Enter')
    return (
      (await page.getByRole('menuitem', { name: 'Workspace' }).isVisible()) &&
      (await page.getByRole('menuitem', { name: 'Projects' }).isVisible())
    )
  })
  await check('Named account control opens Profile', async () => {
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: /account/i }).click()
    return page.getByRole('menuitem', { name: 'Profile' }).isVisible()
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await checkAntaComponent(
    page.locator('a-breadcrumbs'),
    'a-breadcrumbs',
    'Anta breadcrumb trail',
  )
  await checkAntaComponent(
    page.getByRole('heading', { name: 'Roadmap', level: 1 }),
    'a-title',
    'Anta page heading',
  )
  await checkAntaComponent(
    page.getByRole('heading', { name: 'Recent activity', level: 2 }),
    'a-title',
    'Anta section heading',
  )
  await requireUse(
    'Expected an Anta icon in the page heading.',
    async () =>
      (await page
        .getByRole('heading', { name: 'Roadmap', level: 1 })
        .locator('a-icon[shape]')
        .count()) === 1,
  )
  await checkAntaComponent(
    page.locator('a-avatar'),
    'a-avatar',
    'Anta account avatar',
  )
  await checkAntaComponent(
    page.locator('a-menu').last(),
    'a-menu',
    'Anta account menu',
  )
  return failures()
}
