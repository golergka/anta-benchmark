// Verify that the named controls in a sample belong to the installed Anta widgets.

import { optionalTimeout } from './interaction.mjs'

export async function checkTabStrip(page, checkAntaComponent, names) {
  let strip = page.locator('a-tabs')
  for (const name of names) {
    const tab = page.getByRole('tab', { name, exact: true })
    await checkAntaComponent(tab, 'a-tab', `Anta tab matching ${name}`)
    strip = strip.and(tab.locator('xpath=ancestor::a-tabs[1]'))
  }
  await checkAntaComponent(
    strip,
    'a-tabs',
    'Anta strip containing the requested tabs',
  )
}

export async function checkTriggeredMenu(
  page,
  checkAntaComponent,
  trigger,
  content,
  description,
) {
  const matching = page
    .locator('a-menu')
    .filter({ has: content.filter({ visible: true }) })
  // Keep the specific registration diagnostic even if an unregistered menu cannot open.
  let opened = trigger
    .locator('xpath=following-sibling::*[1]')
    .and(page.locator('a-menu:not(:defined)'))
  if ((await trigger.count()) === 1) {
    const alreadyVisible = await matching.elementHandles()
    try {
      await trigger.click()
      await optionalTimeout(() =>
        matching
          .nth(alreadyVisible.length)
          .waitFor({ state: 'attached', timeout: 1000 }),
      )
      const indices = await matching.evaluateAll(
        (menus, previous) =>
          menus.flatMap((menu, index) =>
            previous.includes(menu) ? [] : [index],
          ),
        alreadyVisible,
      )
      for (const index of indices) opened = opened.or(matching.nth(index))
    } finally {
      await Promise.all(alreadyVisible.map((handle) => handle.dispose()))
    }
  }
  await checkAntaComponent(opened, 'a-menu', description)
  return opened
}
