// Grade whether submitted code meets the `Keep a menu working after its trigger is replaced` task.

import { checkTriggeredMenu } from '../../runner/browser/control-ownership.mjs'

import {
  attachedAndPainted,
  visibleText,
  waitForVisible,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, requireSource, failures }) {
  const oldTrigger = page.getByRole('button', { name: /^More$/i })
  const newTrigger = page.getByRole('button', { name: /^Rename options$/i })
  const rename = page.getByRole('menuitem', { name: /^Rename$/i })
  const archive = page.getByRole('menuitem', { name: /^Archive$/i })
  const menuFor = (item) =>
    item.locator('xpath=ancestor::*[self::a-menu or @role="menu"][1]')
  let menuHandle
  let sameMenu = false
  const oldHandle =
    (await oldTrigger.count()) === 1 ? await oldTrigger.elementHandle() : null
  const renamed = await check(
    'Rename reveals the replacement trigger and status',
    async () => {
      await oldTrigger.press('Enter')
      const original = menuFor(rename)
      menuHandle = await original.elementHandle()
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
  await requireSource(
    'The original More trigger was not replaced.',
    () => !!replaced,
  )
  await check(
    'The replacement trigger opens the menu and Archive works',
    async () => {
      if (!renamed) return false
      await newTrigger.press('Enter')
      if (menuHandle)
        sameMenu = await menuFor(archive).evaluate(
          (menu, original) => menu === original,
          menuHandle,
        )
      await archive.click()
      const status = visibleText(page, 'Archived')
      await waitForVisible(status)
      return attachedAndPainted(status)
    },
  )
  await requireSource(
    'The original Anta menu did not remain mounted.',
    () => !!sameMenu,
  )
  await Promise.all([menuHandle?.dispose(), oldHandle?.dispose()])
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTriggeredMenu(
    page,
    checkAntaComponent,
    page.getByRole('button', { name: /^More$/i }),
    page.getByRole('menuitem', { name: 'Rename', exact: true }),
    'Anta menu for the replacement trigger',
  )
  return failures()
}
