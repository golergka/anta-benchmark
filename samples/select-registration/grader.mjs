// Grade whether submitted code meets the `Registered Anta Select keyboard behavior` task.

import { optionalTimeout } from '../../runner/browser/interaction.mjs'

export async function behavior({ page, check, failures }) {
  const select = page
    .getByRole('combobox', { name: 'Assignee' })
    .or(page.getByRole('button', { name: /Assignee|^Alice$/ }))
    .or(page.locator('a-input[aria-haspopup]'))
    .filter({ visible: true })
    .first()
  const bob = page
    .getByRole('option', { name: 'Bob', exact: true })
    .or(page.getByRole('menuitemradio', { name: 'Bob', exact: true }))
    .or(page.getByRole('menuitem', { name: 'Bob', exact: true }))
  await check('ArrowDown and Enter select Bob', async () => {
    // The trigger's accessible name can change when Alice is replaced by Bob.
    const trigger = await select.elementHandle({ timeout: 1500 })
    try {
      await trigger.focus()
      const native = await trigger.evaluate(
        (element) => element instanceof HTMLSelectElement,
      )
      await page.keyboard.press('Enter')
      if (native) {
        await page.keyboard.press('ArrowDown')
        await page.keyboard.press('Enter')
        return await trigger.evaluate(
          (element) =>
            element.selectedOptions[0]?.textContent?.trim() === 'Bob',
        )
      }
      await bob.waitFor({ timeout: 1500 })
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      await bob.waitFor({ state: 'hidden', timeout: 1500 })

      const selection = page
        .getByText(/^(?:Assignee:\s*)?Bob$/i)
        .filter({ visible: true })
        .first()
      const visible = await optionalTimeout(async () => {
        await selection.waitFor({ timeout: 1500 })
        return true
      }, false)
      if (visible) return true
      return await trigger.evaluate(
        (control) =>
          control.isConnected &&
          String(
            control.value ?? control.getAttribute('value'),
          ).toLowerCase() === 'bob',
      )
    } finally {
      await trigger.dispose()
    }
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const menu = page.locator('a-menu')
  const trigger = menu.locator('xpath=preceding-sibling::*[1]')
  await Promise.all([
    checkAntaComponent(menu, 'a-menu', 'Anta Assignee menu'),
    checkAntaComponent(trigger, 'a-input', 'Anta Assignee trigger'),
    requireUse(
      'The Assignee trigger does not identify the Assignee field.',
      async () =>
        (await trigger.count()) === 1 &&
        /assignee/i.test(await trigger.textContent()),
    ),
  ])
  return failures()
}
