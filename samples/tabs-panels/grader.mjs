// Grade whether submitted code meets the `Reveal only the selected report panel` task.

export async function behavior({ page, check, note, failures }) {
  const panels = page
    .getByRole('tabpanel')
    .or(page.locator('a-tabpanel'))
    .filter({ visible: true })
  async function activate(name) {
    const tab = page.getByRole('tab', { name: new RegExp(`^${name}\\b`, 'i') })
    await tab.click()
    for (let offset = 0; offset < 20; offset++) {
      if (await active(tab)) return true
      await page.waitForTimeout(40)
    }
    note(
      name + ' visible panels',
      await panels.evaluateAll((elements) =>
        elements.map((element) => element.getAttribute('value')),
      ),
    )
    return false
  }
  async function active(tab) {
    const selected = await tab.evaluate(
      (element) =>
        element.getAttribute('aria-selected') === 'true' ||
        element.matches('[selected],:state(selected)'),
    )
    if (!selected || (await panels.count()) !== 1) return false
    const controlId = await tab.getAttribute('aria-controls')
    const value = await tab.getAttribute('value')
    return (
      (controlId !== null && (await panels.getAttribute('id')) === controlId) ||
      (value !== null && (await panels.getAttribute('value')) === value)
    )
  }
  await check('Activity selection reveals only Activity', () =>
    activate('Activity'),
  )
  await check('Overview selection restores only Overview', () =>
    activate('Overview'),
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(page.locator('a-tabs'), 'a-tabs', 'Anta report tabs')
  for (const name of ['Activity', 'Overview']) {
    await page
      .getByRole('tab', { name: new RegExp(`^${name}\\b`, 'i') })
      .click()
    await checkAntaComponent(
      page.locator('a-tabpanel').filter({ visible: true }),
      'a-tabpanel',
      `Anta ${name} report panel`,
    )
  }
  return failures()
}
