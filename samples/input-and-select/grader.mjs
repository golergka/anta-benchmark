// Grade whether submitted code meets the `Search a feed` task.

import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, note, failures }) {
  const field = labeledInput(page, /^search$/i)
  const values = {}
  async function matches(step, expected) {
    // Allow the controlled value to settle after React handles the input event.
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    )
    values[step] = await field.inputValue()
    return values[step] === expected
  }
  await check('empty search field', async () => matches('initial', ''))
  await check('typing keeps the query', async () => {
    await field.pressSequentially('hello')
    return matches('typed', 'hello')
  })
  await check('replacing the query keeps the replacement', async () => {
    await field.fill('design')
    return matches('replaced', 'design')
  })
  await check('clearing empties the field', async () => {
    await field.fill('')
    return matches('cleared', '')
  })
  note('fieldValues', values)
  note(
    'eventInField',
    Object.values(values).some((value) =>
      /\[object (?:InputEvent|Event)\]/.test(value),
    ),
  )
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const field = labeledInput(page, /^search$/i)
  await checkAntaInput(
    page,
    field,
    requireUse,
    checkAntaComponent,
    'Search field',
  )
  return failures()
}
