// Grade whether submitted code meets the `Reset an input and independent preview` task.

import { TimeoutError } from '../../runner/browser/browser.mjs'
import {
  checkAntaInput,
  labeledInput,
} from '../../runner/browser/input-field.mjs'
import {
  attachedAndPainted,
  visibleText,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const name = labeledInput(page, /^Name$/i)
  const reset = page.getByRole('button', { name: /^Reset$/i })
  const edited = visibleText(page, /\bLin\b/i)
  const original = visibleText(page, /\bAda\b/i)
  let previewWasEdited = false
  await check('Reset restores the field', async () => {
    await name.fill('Lin')
    previewWasEdited = await attachedAndPainted(edited)
    await reset.click()
    return (await name.inputValue()) === 'Ada'
  })
  await check('Editing and then resetting updates the preview', async () => {
    await original
      .first()
      .waitFor({ state: 'visible', timeout: 750 })
      .catch((error) => {
        if (!(error instanceof TimeoutError)) throw error
      })
    return previewWasEdited && (await attachedAndPainted(original))
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const name = labeledInput(page, /^Name$/i)
  await checkAntaInput(page, name, requireUse, checkAntaComponent, 'Name field')
  return failures()
}
