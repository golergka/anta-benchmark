// Grade whether submitted code meets the `Escape from a tooltip inside a dialog` task.

export async function behavior({ page, check, failures }) {
  const trigger = page.getByRole('button', {
    name: 'Open settings',
    exact: true,
  })
  const help = page.getByRole('button', { name: /^Help/ }).first()
  const tooltipText = page
    .getByText('More information', { exact: true })
    .first()
  const focused = (locator) =>
    locator.evaluate(
      (element) => element.getRootNode().activeElement === element,
    )
  let opened = false
  await check('First Escape closes only the tooltip', async () => {
    await trigger.click()
    await help.focus()
    await help.hover()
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
    return await help.isVisible()
  })
  await check(
    'First Escape keeps Help focused',
    async () => opened && (await help.isVisible()) && (await focused(help)),
  )
  await check(
    'Second Escape closes Dialog and restores opener focus',
    async () => {
      if (!opened || !(await help.isVisible())) return false
      await page.keyboard.press('Escape')
      await help.waitFor({ state: 'hidden' })
      return await focused(trigger)
    },
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const dialog = page.locator('a-dialog').first()
  const tooltip = page.locator('a-tooltip').first()
  await Promise.all([
    checkAntaComponent(dialog, 'a-dialog', 'Anta settings dialog'),
    checkAntaComponent(tooltip, 'a-tooltip', 'Anta help tooltip'),
  ])
  return failures()
}
