// Grade job actions, transfer feedback, undo, and design-system use.
const names = ['Sales report', 'Usage report']
const row = (page, name) =>
  page
    .locator('section, article, a-card, [role=region]')
    .filter({ has: page.getByRole('heading', { name, exact: true }) })
    .last()
async function open(page, name) {
  await row(page, name)
    .getByRole('button', { name: `Actions for ${name}` })
    .click()
}
export async function behavior({ page, check, failures }) {
  await check('actions are scoped and grouped', async () => {
    await open(page, names[0])
    const r = row(page, names[0])
    return (
      (await r.getByRole('group', { name: 'Export' }).isVisible()) &&
      (await r.getByRole('group', { name: 'Manage' }).isVisible()) &&
      (await r.getByRole('menuitem', { name: 'Download' }).isDisabled()) &&
      (await r.getByRole('separator').count()) > 0
    )
  })
  await check('copy URL copies the selected report URL', async () => {
    await page.evaluate(() => {
      window.__copied = ''
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (value) => {
            window.__copied = value
          },
        },
      })
    })
    await row(page, names[0])
      .getByRole('menuitem', { name: 'Copy URL' })
      .click()
    return await page.evaluate(
      () => window.__copied === 'https://example.com/exports/1',
    )
  })
  await check('export waits before reporting bytes', async () => {
    const r = row(page, names[0])
    if (!(await r.getByRole('menuitem', { name: 'Start export' }).isVisible()))
      await open(page, names[0])
    await r.getByRole('menuitem', { name: 'Start export' }).click()
    await r.getByText('Preparing export…').waitFor({ state: 'visible' })
    await r.getByRole('progressbar').waitFor({ state: 'visible' })
    return await r.getByText('50 of 100 bytes').isVisible()
  })
  await check('undo notices are independent', async () => {
    for (const name of names) {
      await open(page, name)
      await row(page, name).getByRole('menuitem', { name: 'Remove' }).click()
    }
    await page.getByRole('button', { name: `Undo ${names[0]}` }).click()
    return (
      !(await page
        .getByRole('button', { name: `Undo ${names[0]}` })
        .isVisible()) &&
      (await page.getByRole('button', { name: `Undo ${names[1]}` }).isVisible())
    )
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
  const r = row(page, names[0])
  for (const tag of [
    'a-menu',
    'a-menu-item',
    'a-copy',
    'a-menu-separator',
    'a-menu-group',
  ])
    await checkAntaComponent(
      r.locator(tag).first(),
      tag,
      `Anta ${tag} for job actions`,
    )
  await checkAntaComponent(
    page.locator('a-toaster'),
    'a-toaster',
    'Anta notification region',
  )
  const trigger = r.getByRole('button', { name: `Actions for ${names[0]}` })
  if ((await trigger.count()) === 1) await trigger.click()
  const start = r.getByRole('menuitem', { name: 'Start export' })
  await start.waitFor({ state: 'visible', timeout: 1000 }).catch(() => {})
  if (await start.isVisible()) {
    await start.click()
    await requireUse('Anta waiting indicator', () =>
      isAntaStyle(r.locator('a-loader'), 'a-loader'),
    )
    await r.getByRole('progressbar').waitFor({ state: 'visible' })
    await requireUse('Anta byte progress', () =>
      isAntaStyle(r.getByRole('progressbar'), 'a-progress'),
    )
  } else {
    await requireUse('Anta waiting indicator', () => false)
    await requireUse('Anta byte progress', () => false)
  }
  const other = row(page, names[1])
  const otherTrigger = other.getByRole('button', {
    name: `Actions for ${names[1]}`,
  })
  if ((await otherTrigger.count()) === 1) await otherTrigger.click()
  const remove = other.getByRole('menuitem', { name: 'Remove' })
  await remove.waitFor({ state: 'visible', timeout: 1000 }).catch(() => {})
  if (await remove.isVisible()) {
    await remove.click()
    await page
      .locator('a-toast')
      .waitFor({ state: 'attached', timeout: 1000 })
      .catch(() => {})
  }
  await checkAntaComponent(
    page.locator('a-toast'),
    'a-toast',
    'Anta undo notification',
  )
  return failures()
}
