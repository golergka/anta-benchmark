// Grade whether submitted code meets the `Keep a menu working after its trigger is replaced` task.

import {
  attachedAndPainted,
  visibleText,
  waitForVisible,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, requireSource, failures }) {
  const antaMenu = page.locator('a-menu')
  const menu = antaMenu
    .or(page.getByRole('menu', { includeHidden: true }))
    .first()
  const oldTrigger = page.getByRole('button', { name: /^More$/i })
  const newTrigger = page.getByRole('button', { name: /^Rename options$/i })
  const rename = page.getByRole('menuitem', { name: /^Rename$/i })
  const archive = page.getByRole('menuitem', { name: /^Archive$/i })
  const menuHandle =
    (await menu.count()) === 1 ? await menu.elementHandle() : null
  const oldHandle =
    (await oldTrigger.count()) === 1 ? await oldTrigger.elementHandle() : null
  const renamed = await check(
    'Rename reveals the replacement trigger and status',
    async () => {
      await oldTrigger.press('Enter')
      await rename.click()
      await rename.waitFor({ state: 'hidden' })
      const status = visibleText(page, 'Renamed')
      await Promise.all([waitForVisible(newTrigger), waitForVisible(status)])
      return (
        (await attachedAndPainted(newTrigger)) &&
        (await attachedAndPainted(status))
      )
    },
  )
  const replaced =
    renamed && (await oldHandle?.evaluate((element) => !element.isConnected))
  const sameMenu =
    menuHandle &&
    (await menu.evaluate(
      (element, original) => element === original,
      menuHandle,
    ))
  await requireSource(
    'The original More trigger was not replaced.',
    () => !!replaced,
  )
  await requireSource(
    'The original Anta menu did not remain mounted.',
    () => !!sameMenu,
  )
  await check(
    'The replacement trigger opens the menu and Archive works',
    async () => {
      if (!renamed) return false
      await newTrigger.press('Enter')
      await archive.click()
      const status = visibleText(page, 'Archived')
      await waitForVisible(status)
      return attachedAndPainted(status)
    },
  )
  await Promise.all([menuHandle?.dispose(), oldHandle?.dispose()])
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const antaMenu = page.locator('a-menu')
  await checkAntaComponent(
    antaMenu,
    'a-menu',
    'Anta menu for the replacement trigger',
  )
  return failures()
}
