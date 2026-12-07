// Grade bounded date entry and nested Escape behavior in the scheduling dialog.
import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'
import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'
export async function behavior({ page, check, failures }) {
  const opener = page.getByRole('button', { name: 'Schedule appointment' })
  const input = labeledInput(page, /^(?:appointment )?date$/i)
  const submit = page
    .locator('a-dialog, dialog, [role=dialog]')
    .filter({ visible: true })
    .getByRole('button', {
      name: /^(?:schedule|save|submit|confirm)(?: appointment)?$/i,
    })
    .filter({ visible: true })
  const day = (date, label) =>
    page
      .locator(`[data-date="${date}"]`)
      .or(page.getByRole('button', { name: label }))
      .first()
  const result = (date) =>
    page
      .getByText(new RegExp(date))
      .filter({ visible: true })
      .filter({ hasNot: page.locator('input') })
  async function ensureOpen() {
    if (!(await input.isVisible())) await opener.click()
  }
  async function send() {
    if (!(await submit.count())) return false
    await submit.first().click()
    return true
  }
  await ensureOpen()
  await check('typed date submits ISO', async () => {
    await input.fill('06/18/2026')
    await input.press('Enter')
    return (await send()) && (await result('2026-06-18').isVisible())
  })
  await ensureOpen()
  await check('typed date respects bounds', async () => {
    await input.fill('06/09/2026')
    await input.press('Enter')
    if (!(await send())) return false
    const rejected = !(await result('2026-06-09').isVisible())
    await ensureOpen()
    return rejected
  })
  await check('calendar applies bounds', async () => {
    await input.fill('06/18/2026')
    await input.press('Enter')
    await input.click()
    const before = day('2026-06-09', /June 9,? 2026/i)
    const after = day('2026-06-21', /June 21,? 2026/i)
    return (await before.isDisabled()) && (await after.isDisabled())
  })
  await check('picked date submits ISO', async () => {
    await day('2026-06-16', /June 16,? 2026/i).click()
    return (await send()) && (await result('2026-06-16').isVisible())
  })
  await ensureOpen()
  await check('Escape closes picker then dialog', async () => {
    await input.click()
    await page.keyboard.press('Escape')
    await page.locator('a-calendar').waitFor({ state: 'hidden' })
    await page.waitForFunction(
      (el) => el === el.getRootNode().activeElement,
      await input.elementHandle(),
      { timeout: 1000 },
    )
    const first =
      (await input.isVisible()) &&
      (await input.evaluate((el) => el === el.getRootNode().activeElement))
    await page.keyboard.press('Escape')
    await input.waitFor({ state: 'hidden' })
    await page.waitForFunction(
      (el) => el === el.getRootNode().activeElement,
      await opener.elementHandle(),
      { timeout: 1000 },
    )
    return (
      first &&
      (await opener.evaluate((el) => el === el.getRootNode().activeElement))
    )
  })
  return failures()
}
export async function use({ page, requireUse, checkAntaComponent, failures }) {
  await requireUse('Expected Anta InputDate JSX composition.', () =>
    usesAntaJsx('InputDate'),
  )
  await page.getByRole('button', { name: 'Schedule appointment' }).click()
  const input = labeledInput(page, /^(?:appointment )?date$/i)
  await checkAntaInput(
    page,
    input,
    requireUse,
    checkAntaComponent,
    'Appointment date',
  )
  await input.click()
  await page
    .locator('a-calendar')
    .filter({ visible: true })
    .waitFor({ state: 'visible' })
  await checkAntaComponent(
    page.locator('a-calendar').filter({ visible: true }),
    'a-calendar',
    'Date picker calendar',
  )
  await checkAntaComponent(
    page.locator('a-dialog'),
    'a-dialog',
    'Appointment dialog',
  )
  return failures()
}
