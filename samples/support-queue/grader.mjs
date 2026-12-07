// Check support queue filtering and the corresponding Anta controls.
import {
  checkAntaInput,
  labeledInput,
} from '../../runner/browser/input-field.mjs'

// Rendering the queue and both date pickers can delay a worker's input events.
const interactionTimeout = 8000
export async function behavior({ page, check, reload, failures }) {
  page.setDefaultTimeout(interactionTimeout)
  const trigger = page.getByRole('button', { name: 'Narrow results' })
  const search = page
    .getByRole('textbox', {
      name: /Search choices|Filter all facets/,
    })
    .or(labeledInput(page, 'Search choices'))
  let native = false
  let separate = false
  const select = (name) =>
    page
      .locator('a-input')
      .filter({
        has: page.locator('[slot=label]').getByText(name, { exact: true }),
      })
      .locator('[part~=input]')
  const choose = async (name) => {
    await search.fill(name)
    if (separate) {
      const control = select(name === 'Open' ? 'Status' : 'Owners')
      if ((await control.getAttribute('aria-expanded')) !== 'true')
        await control.click()
    }
    if (native)
      await page
        .getByText(name, { exact: true })
        .filter({ visible: true })
        .click()
    else
      await page
        .locator('[role^=menuitem]')
        .filter({ hasText: name, visible: true })
        .click()
  }
  await trigger.click()
  native = (await page.locator('input[type=radio]').count()) > 0
  separate = !native && (await labeledInput(page, 'Search choices').count()) > 0
  await check('search finds status and owner choices', async () => {
    await search.fill('Open')
    if (separate) await select('Status').click()
    await page
      .getByText('Open', { exact: true })
      .filter({ visible: true })
      .first()
      .waitFor()
    const status = await page
      .getByText('Open', { exact: true })
      .filter({ visible: true })
      .count()
    if (separate) await select('Status').click()
    await search.fill('Maya')
    if (separate) await select('Owners').click()
    await page
      .getByText('Maya', { exact: true })
      .filter({ visible: true })
      .first()
      .waitFor()
    const owner = await page
      .getByText('Maya', { exact: true })
      .filter({ visible: true })
      .count()
    if (separate) await select('Owners').click()
    return status > 0 && owner > 0
  })
  await check('status and multiple owners filter results', async () => {
    await choose('Open')
    await choose('Maya')
    await choose('Owen')
    await page.getByText('2 results', { exact: true }).waitFor()
    return (
      (await page.getByText('2 results', { exact: true }).isVisible()) &&
      (await page.getByText('Payment delayed', { exact: false }).isVisible()) &&
      (await page.getByText('Login issue', { exact: false }).isVisible())
    )
  })
  await check('remove one owner keeps the other and status', async () => {
    await page.getByRole('button', { name: 'Remove Owner: Maya' }).click()
    await page.getByText(/^1 results?$/).waitFor()
    return (
      (await page
        .getByRole('button', { name: 'Remove Owner: Owen' })
        .isVisible()) &&
      (await page
        .getByRole('button', { name: 'Remove Status: Open' })
        .isVisible()) &&
      (await page.getByText(/^1 results?$/).isVisible())
    )
  })
  await reload()
  await check('subject words filter the queue', async () => {
    await trigger.click()
    if (!native && !separate)
      await page
        .getByRole('menuitem', { name: 'Words in subject' })
        .filter({ visible: true })
        .click()
    const subject = page
      .getByRole('textbox', { name: 'Words in subject' })
      .or(labeledInput(page, 'Words in subject'))
    await subject.fill('Payment')
    await subject.press('Enter')
    await page.getByText('2 results', { exact: true }).waitFor()
    return (
      (await page.getByText('2 results', { exact: true }).isVisible()) &&
      !(await page.getByText('Login issue', { exact: false }).isVisible())
    )
  })
  await reload()
  await check('each date picker closes after selection', async () => {
    await trigger.click()
    if (!native && !separate)
      await page
        .getByRole('menuitem', { name: 'Received' })
        .filter({ visible: true })
        .press('ArrowRight')
    const from = native
      ? page.getByLabel('From', { exact: true })
      : labeledInput(page, 'From')
    const to = native
      ? page.getByLabel('To', { exact: true })
      : labeledInput(page, 'To')
    if (native) {
      await from.fill('2026-06-10')
      await to.fill('2026-06-12')
      return (
        (await from.inputValue()) === '2026-06-10' &&
        (await to.inputValue()) === '2026-06-12'
      )
    }
    const dialog = page
      .getByRole('dialog', { name: 'Choose date' })
      .filter({ visible: true })
    const chooseDay = async (input, dayIndex) => {
      await input.click()
      if (!(await dialog.isVisible())) await input.press('ArrowDown')
      const days = dialog
        .getByRole('group')
        .getByRole('button', { disabled: false })
      await days.nth(dayIndex).click()
      await dialog.waitFor({ state: 'hidden' })
    }
    await chooseDay(from, 10)
    if (!(await to.isVisible())) return false
    const selectedFrom = await from.inputValue()
    await chooseDay(to, 15)
    return (
      !!selectedFrom &&
      (await from.inputValue()) === selectedFrom &&
      !!(await to.inputValue())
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
  page.setDefaultTimeout(interactionTimeout)
  await checkAntaComponent(
    page.locator('a-menu').first(),
    'a-menu',
    'Anta filter menu',
  )
  await requireUse('Expected the Anta faceted subject editor', () =>
    isAntaStyle(page.locator('a-select-faceted-text'), 'a-select-faceted-text'),
  )
  await page.getByRole('button', { name: 'Narrow results' }).click()
  if (await page.locator('input[type=radio]').count()) {
    await requireUse('Expected Anta owner tags and date fields', () => false)
    return failures()
  }
  if (await labeledInput(page, 'Search choices').count()) {
    await labeledInput(page, 'Search choices').fill('Maya')
    const owners = page
      .locator('a-input')
      .filter({
        has: page.locator('[slot=label]').getByText('Owners', { exact: true }),
      })
      .locator('[part~=input]')
    await owners.click()
    await page
      .locator('[role^=menuitem]')
      .filter({ hasText: 'Maya', visible: true })
      .click()
    await page.getByRole('button', { name: 'Remove Owner: Maya' }).waitFor()
    await checkAntaComponent(
      page.locator('a-tag').filter({ hasText: 'Owner: Maya' }),
      'a-tag',
      'Anta owner tag',
    )
    await checkAntaInput(
      page,
      labeledInput(page, 'From'),
      requireUse,
      checkAntaComponent,
      'From date field',
    )
    await checkAntaInput(
      page,
      labeledInput(page, 'To'),
      requireUse,
      checkAntaComponent,
      'To date field',
    )
    await checkAntaComponent(
      page.locator('a-calendar').nth(0),
      'a-calendar',
      'Anta From date picker',
    )
    await checkAntaComponent(
      page.locator('a-calendar').nth(1),
      'a-calendar',
      'Anta To date picker',
    )
    return failures()
  }
  const search = page.getByRole('textbox', { name: 'Filter all facets' })
  await search.fill('Maya')
  await page
    .locator('[role^=menuitem]')
    .filter({ hasText: 'Maya', visible: true })
    .click()
  await page.getByRole('button', { name: 'Remove Owner: Maya' }).waitFor()
  await checkAntaComponent(
    page.locator('a-tag').filter({ hasText: 'Owner: Maya' }),
    'a-tag',
    'Anta owner tag',
  )
  await search.fill('')
  await page
    .getByRole('menuitem', { name: /Received/ })
    .filter({ visible: true })
    .click()
  await checkAntaInput(
    page,
    labeledInput(page, 'From'),
    requireUse,
    checkAntaComponent,
    'From date field',
  )
  await checkAntaInput(
    page,
    labeledInput(page, 'To'),
    requireUse,
    checkAntaComponent,
    'To date field',
  )
  await checkAntaComponent(
    page.locator('a-calendar').nth(0),
    'a-calendar',
    'Anta From date picker',
  )
  await checkAntaComponent(
    page.locator('a-calendar').nth(1),
    'a-calendar',
    'Anta To date picker',
  )
  return failures()
}
