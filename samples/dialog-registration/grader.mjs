// Grade whether submitted code meets the `Focus Cancel in a delete confirmation` task.

import { attachedAndPainted } from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const trigger = page.getByRole('button', { name: /^Delete draft$/i }).first()
  const dialog = page
    .getByRole('dialog')
    .or(page.getByRole('alertdialog'))
    .filter({ visible: true })
  const cancel = page
    .getByRole('button', { name: /^Cancel$/i })
    .filter({ visible: true })
  const focused = (locator) =>
    locator
      .count()
      .then(
        (count) =>
          count === 1 &&
          locator.evaluate((element) => element.matches(':focus')),
      )
  const opened = await check('The confirmation dialog opens', async () => {
    await trigger.click()
    return attachedAndPainted(dialog)
  })
  await check('Cancel receives initial focus', () => focused(cancel))
  await check('Escape closes and restores trigger focus', async () => {
    if (!opened) return false
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden', timeout: 1800 })
    return focused(trigger)
  })
  await check('Outside click closes the dialog', async () => {
    if (!(await dialog.isVisible())) await trigger.click()
    await dialog.waitFor({ state: 'visible' })
    const bounds = await dialog.boundingBox()
    const viewport = page.viewportSize()
    if (!bounds || !viewport) return false
    const point = [
      [1, 1],
      [viewport.width - 2, 1],
      [1, viewport.height - 2],
      [viewport.width - 2, viewport.height - 2],
    ].find(
      ([x, y]) =>
        x < bounds.x ||
        x > bounds.x + bounds.width ||
        y < bounds.y ||
        y > bounds.y + bounds.height,
    )
    if (!point) return false
    await page.mouse.click(...point)
    await dialog.waitFor({ state: 'hidden', timeout: 1800 })
    return true
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const trigger = page.getByRole('button', { name: /^Delete draft$/i }).first()
  if (await trigger.isVisible()) await trigger.click()
  await checkAntaComponent(
    page.locator('a-dialog'),
    'a-dialog',
    'Anta dialog for dialog registration',
  )
  return failures()
}
