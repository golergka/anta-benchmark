// Grade whether submitted code meets the `Start time with a shared draft handler` task.

import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, note, failures }) {
  const time = page.locator('a-input-time')
  const usesTime = (await time.count()) === 1
  const field = labeledInput(page, /^start time$/i)
  await check('initial time', async () =>
    usesTime
      ? (await time.evaluate((el) => el.value)) === '09:30'
      : (await field.inputValue()) === '09:30',
  )
  await check('save edited time', async () => {
    if (usesTime) {
      await time.getByRole('textbox', { name: 'Hour' }).fill('10')
      await time.getByRole('textbox', { name: 'Minute' }).fill('45')
    } else {
      await field.fill('10:45')
    }
    await page.getByRole('button', { name: 'Save' }).click()
    const saved = await page
      .getByLabel('Saved draft')
      .or(page.locator('output'))
      .textContent()
    note('saved', saved)
    try {
      return JSON.parse(saved)?.time === '10:45'
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error
      return false
    }
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const time = page.locator('a-input-time')
  const usesTime = (await time.count()) === 1
  const field = labeledInput(page, /^start time$/i)
  usesTime
    ? await checkAntaComponent(time, 'a-input-time', 'Anta Start time input')
    : await checkAntaInput(
        page,
        field,
        requireUse,
        checkAntaComponent,
        'Start time field',
      )
  return failures()
}
