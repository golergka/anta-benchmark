// Grade whether successive Escape presses dismiss the Help tooltip and Settings dialog.

import { TimeoutError } from '../../runner/browser/browser.mjs'

const settingsTrigger = (page) =>
  page.getByRole('button', {
    name: 'Open settings',
    exact: true,
  })

const helpButton = (page) => page.getByRole('button', { name: /^Help\b/i })
const tooltipContent = (page) =>
  page.getByText('More information', { exact: true }).filter({ visible: true })
const focused = (locator) =>
  locator.evaluate((element) => element.getRootNode().activeElement === element)

async function settingsWithHelp(page) {
  const buttons = helpButton(page)
  const dialogs = page
    .locator(
      'dialog, [role="dialog"], [role="alertdialog"], a-dialog:not(:defined)',
    )
    .filter({ visible: true })
  const name = /^Settings\b/i
  const named = page
    .getByRole('dialog', { name })
    .or(page.getByRole('alertdialog', { name }))
    .or(dialogs.filter({ has: page.getByRole('heading', { name }) }))
  for (const dialog of [
    ...(await dialogs.and(named).all()),
    ...(await dialogs.all()),
  ]) {
    const dialogNode = await dialog.elementHandle()
    try {
      const index = await buttons.evaluateAll(
        (controls, modal) =>
          controls.findIndex((button) => {
            for (
              let node = button;
              node;
              node =
                node.assignedSlot ??
                node.parentElement ??
                node.getRootNode().host
            ) {
              if (node === modal) return true
              if (
                node.matches(
                  'dialog, [role="dialog"], [role="alertdialog"], a-dialog:not(:defined)',
                )
              )
                return false
            }
            return false
          }),
        dialogNode,
      )
      if (index >= 0) return { dialog, help: buttons.nth(index) }
    } finally {
      await dialogNode.dispose()
    }
  }
  return null
}

async function revealHelp(page, help) {
  await help.focus()
  if (!(await tooltipContent(page).first().isVisible())) await help.hover()
}

export async function behavior({ page, check, failures }) {
  const trigger = settingsTrigger(page)
  const tooltipText = tooltipContent(page).first()
  let opened = false
  let settings
  await check('First Escape closes only the tooltip', async () => {
    await trigger.click()
    await helpButton(page).first().waitFor({ timeout: 1200 })
    settings = await settingsWithHelp(page)
    if (!settings) return false
    await revealHelp(page, settings.help)
    await tooltipText.waitFor({ state: 'visible' })
    opened = true
    await page.keyboard.press('Escape')
    await tooltipText.waitFor({ state: 'hidden' })
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    )
    return await settings.dialog.isVisible()
  })
  await check(
    'First Escape keeps Help focused',
    async () =>
      opened &&
      (await settings.help.isVisible()) &&
      (await focused(settings.help)),
  )
  await check(
    'Second Escape closes Dialog and restores opener focus',
    async () => {
      if (!opened || !(await settings.dialog.isVisible())) return false
      await page.keyboard.press('Escape')
      await settings.dialog.waitFor({ state: 'hidden' })
      return await focused(trigger)
    },
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const trigger = settingsTrigger(page)
  if (await trigger.isVisible()) await trigger.click()
  let settings
  try {
    await helpButton(page).first().waitFor({ timeout: 1200 })
    settings = await settingsWithHelp(page)
    if (settings) {
      await revealHelp(page, settings.help)
      await tooltipContent(page).first().waitFor({ timeout: 1200 })
    }
  } catch (error) {
    if (!(error instanceof TimeoutError)) throw error
  }

  const dialogs = page.locator('a-dialog')
  const tooltips = page.locator('a-tooltip')
  const dialogNode = settings ? await settings.dialog.elementHandle() : null
  const dialogIndex = await dialogs.evaluateAll(
    (elements, modal) =>
      elements.findIndex(
        (element) => element === modal || modal?.getRootNode().host === element,
      ),
    dialogNode,
  )
  await dialogNode?.dispose()
  const helpNode = settings ? await settings.help.elementHandle() : null
  const tooltipIndex = await tooltips.evaluateAll(
    (elements, button) =>
      elements.findIndex((element) => {
        if (!button || element.textContent.trim() !== 'More information')
          return false
        const owner = element.parentElement
        const description = button.ariaDescribedByElements ?? []
        const buttonHost = button.getRootNode().host ?? button
        const helpWrapper =
          owner?.contains(buttonHost) &&
          owner.querySelectorAll('button, a-button, [role="button"]').length ===
            1
        const anchored =
          owner === button ||
          owner === buttonHost ||
          helpWrapper ||
          description.some((node) => node === element || element.contains(node))
        if (!anchored) return false
        if (!element.matches(':defined')) return true
        return Boolean(
          element.shadowRoot?.querySelector('[role="tooltip"]:popover-open'),
        )
      }),
    helpNode,
  )
  await helpNode?.dispose()

  await Promise.all([
    checkAntaComponent(
      dialogs.nth(dialogIndex < 0 ? await dialogs.count() : dialogIndex),
      'a-dialog',
      'Anta settings dialog',
    ),
    checkAntaComponent(
      tooltips.nth(tooltipIndex < 0 ? await tooltips.count() : tooltipIndex),
      'a-tooltip',
      'Anta help tooltip',
    ),
  ])
  return failures()
}
