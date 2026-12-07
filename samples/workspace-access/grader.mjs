// Grade the access settings behavior and the components used for each control.
const people = ['Jamie Doe', 'Robin Lee', 'Morgan Chen']
const personRow = (page, name) =>
  page
    .locator('section, article, a-card, [role=region]')
    .filter({ has: page.getByRole('heading', { name, exact: true }) })
    .last()
const selected = (page, name) =>
  page.getByRole('checkbox', { name, exact: true })
const state = (locator) =>
  locator.evaluate((el) =>
    typeof el.checked === 'boolean'
      ? el.checked
      : el.getAttribute('aria-checked') === 'true',
  )
export async function behavior({ page, check, failures }) {
  const all = selected(page, 'Select eligible people')
  const rows = people.map((person) => selected(page, `Select ${person}`))
  await check(
    'eligible selection starts mixed',
    async () =>
      (await all.evaluate(
        (el) => el.indeterminate || el.getAttribute('aria-checked') === 'mixed',
      )) &&
      (await state(rows[0])) &&
      !(await state(rows[1])) &&
      (await rows[2].isDisabled()),
  )
  await check('bulk selection respects ineligible person', async () => {
    await all.click()
    return (
      (await state(rows[0])) && (await state(rows[1])) && (await state(rows[2]))
    )
  })
  await check('individual activity saves independently', async () => {
    const first = personRow(page, people[0])
    const second = personRow(page, people[1])
    await first.getByRole('switch').click()
    await first
      .getByRole('button', { name: /^(?:Save|Save Jamie Doe)$/ })
      .click()
    return (
      (await first.getByText(/^(?:Email )?off$/i).isVisible()) &&
      (await second.getByText(/^(?:Email )?off$/i).isVisible())
    )
  })
  await check('explanation appears on focus', async () => {
    await page.keyboard.press('Tab')
    await page.getByRole('button', { name: 'Why Jamie Doe access' }).focus()
    const help = page
      .getByText('Access is managed by your workspace owner')
      .filter({ visible: true })
      .first()
    await help.waitFor({ state: 'visible' })
    return await help.isVisible()
  })
  await check('explanation appears on hover', async () => {
    const button = page.getByRole('button', { name: 'Why Robin Lee access' })
    await button.hover()
    const help = page
      .getByText('Access is managed by your workspace owner')
      .filter({ visible: true })
      .first()
    await help.waitFor({ state: 'visible' })
    return await help.isVisible()
  })
  await check(
    'profile pictures appear',
    async () =>
      (await personRow(page, people[0]).locator('img, a-avatar').count()) > 0 &&
      (await personRow(page, people[1])
        .locator('a-avatar, [aria-label="Robin Lee"]')
        .count()) > 0,
  )
  return failures()
}
export async function use({
  page,
  checkAntaComponent,
  isAntaStyle,
  requireUse,
  failures,
}) {
  for (const person of people) {
    const row = personRow(page, person)
    await checkAntaComponent(
      row.locator('a-avatar'),
      'a-avatar',
      `Anta picture for ${person}`,
    )
    await checkAntaComponent(
      selected(page, `Select ${person}`),
      'a-checkbox',
      `Anta selection for ${person}`,
    )
    await checkAntaComponent(
      row.locator('a-switch'),
      'a-switch',
      `Anta activity setting for ${person}`,
    )
    await requireUse(`Anta action icon for ${person}`, () =>
      isAntaStyle(row.locator('a-icon'), 'a-icon'),
    )
    await checkAntaComponent(
      row.locator('a-tooltip'),
      'a-tooltip',
      `Anta explanation for ${person}`,
    )
  }
  await checkAntaComponent(
    selected(page, 'Select eligible people'),
    'a-checkbox',
    'Anta bulk selection',
  )
  return failures()
}
