// Grade whether submitted code meets the `Focus-accessible Tooltip` task.

import {
  visibleText,
  waitForVisible,
  attachedAndPainted,
} from '../../runner/browser/locators.mjs'
const copy = (page) =>
  page
    .getByRole('button', { name: /Copy link/ })
    .filter({ visible: true })
    .first()

export async function behavior({ page, check, failures }) {
  const button = copy(page),
    help = visibleText(page, 'Copies the share link')
  await waitForVisible(button)
  await check('focus shows explanation', async () => {
    await button.focus()
    await waitForVisible(help)
    return await attachedAndPainted(help)
  })
  await check('Escape hides explanation and keeps focus', async () => {
    await page.keyboard.press('Escape')
    await help.first().waitFor({ state: 'hidden', timeout: 1000 })
    return (
      !(await attachedAndPainted(help)) &&
      (await button.evaluate((el) => el.getRootNode().activeElement === el))
    )
  })
  await check('hover shows explanation', async () => {
    await button.blur()
    await page.mouse.move(790, 590)
    await button.hover()
    await waitForVisible(help)
    return await attachedAndPainted(help)
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.getByRole('button', { name: 'Copy link' }).locator('a-tooltip'),
    'a-tooltip',
    'Anta Copy link tooltip',
  )
  return failures()
}
