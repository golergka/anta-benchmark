// Grade whether submitted code meets the `Keep focus in the name editor` task.

import {
  checkAntaInput,
  labeledInput,
} from '../../runner/browser/input-field.mjs'
import {
  attachedAndPainted,
  visibleText,
} from '../../runner/browser/locators.mjs'

async function hasFocus(locator) {
  return locator
    .count()
    .then(
      (count) =>
        count === 1 &&
        locator.evaluate(
          (element) => element.getRootNode().activeElement === element,
        ),
    )
}

export async function behavior({ page, check, failures }) {
  const edit = page.getByRole('button', { name: /^Edit$/i })
  const name = labeledInput(page, /^Name$/i)
  const refresh = page.getByRole('button', { name: /^Refresh$/i })
  const status = visibleText(page, /\bRefreshed\b/i)
  await check('Opening focuses Name', async () => {
    await edit.click()
    return hasFocus(name)
  })
  await page.keyboard.press('Tab')
  await check('Tab moves to Refresh', () => hasFocus(refresh))
  await check('Refresh updates status and keeps keyboard focus', async () => {
    const before = (await status.first().isVisible())
      ? await status.first().textContent()
      : null
    await page.keyboard.press('Enter')
    return (
      (await attachedAndPainted(status)) &&
      (await status.first().textContent()) !== before &&
      (await hasFocus(refresh))
    )
  })
  await check('Closing restores focus to Edit', async () => {
    await page.keyboard.press('Escape')
    await name.waitFor({ state: 'hidden' })
    return hasFocus(edit)
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const trigger = page.getByRole('button', { name: /^Edit$/i })
  if (await trigger.isVisible()) await trigger.click()
  const name = labeledInput(page, /^Name$/i)
  await Promise.all([
    checkAntaComponent(
      page.locator('a-dialog'),
      'a-dialog',
      'Anta edit dialog',
    ),
    checkAntaInput(page, name, requireUse, checkAntaComponent, 'Name field'),
  ])
  return failures()
}
