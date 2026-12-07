// Grade report tab selection, panel visibility, and the ownership of both.

const reportTab = (page, name) =>
  page.getByRole('tab', { name: new RegExp(`^${name}\\b`, 'i') })

const visiblePanels = (page) =>
  page
    .getByRole('tabpanel')
    .or(page.locator('a-tabpanel'))
    .filter({ visible: true })

async function showsSelectedPanel(panels, tab, verifyOwnership) {
  const control = await tab.elementHandle()
  try {
    return await panels.evaluateAll(
      (elements, { control, verifyOwnership }) => {
        if (elements.length !== 1) return false
        const [panel] = elements
        const selected =
          control.getAttribute('aria-selected') === 'true' ||
          control.matches('[selected],:state(selected)')
        if (!selected) return false

        const strip = control.closest('a-tabs')
        const value = control.getAttribute('value')
        if (verifyOwnership && strip?.value !== value) return false

        const references = (from, attribute, reflected, to) =>
          from[reflected]?.includes(to) ||
          from
            .getAttribute(attribute)
            ?.split(/\s+/)
            .some((id) => from.getRootNode().getElementById?.(id) === to)
        if (
          references(control, 'aria-controls', 'ariaControlsElements', panel) ||
          references(
            panel,
            'aria-labelledby',
            'ariaLabelledByElements',
            control,
          )
        ) {
          return true
        }
        if (value === null || panel.getAttribute('value') !== value)
          return false
        if (!verifyOwnership) return true

        // Anta panels pair with the strip in their sibling group by value.
        if (!panel.matches('a-tabpanel:state(active)')) return false
        let nested = 0
        for (
          let sibling = panel.previousElementSibling;
          sibling;
          sibling = sibling.previousElementSibling
        ) {
          if (sibling.matches('template[data-anta-tabs-end]')) nested++
          if (sibling.localName !== 'a-tabs') continue
          if (nested === 0) return sibling === strip
          nested--
        }
        return false
      },
      { control, verifyOwnership },
    )
  } finally {
    await control.dispose()
  }
}

async function activate(page, name, verifyOwnership = false) {
  const tab = reportTab(page, name)
  const panels = visiblePanels(page)
  await tab.click()
  for (let attempt = 0; attempt < 20; attempt++) {
    if (await showsSelectedPanel(panels, tab, verifyOwnership)) return true
    await page.waitForTimeout(40)
  }
  return false
}

export async function behavior({ page, check, note, failures }) {
  async function checkSelection(name) {
    if (await activate(page, name)) return true
    note(
      name + ' visible panels',
      await visiblePanels(page).evaluateAll((elements) =>
        elements.map((element) => element.getAttribute('value')),
      ),
    )
    return false
  }
  await check('Activity selection reveals only Activity', () =>
    checkSelection('Activity'),
  )
  await check('Overview selection restores only Overview', () =>
    checkSelection('Overview'),
  )
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const overview = reportTab(page, 'Overview')
  const activity = reportTab(page, 'Activity')
  const strip = overview.locator('xpath=ancestor::a-tabs[1]')
  const components = await Promise.all([
    checkAntaComponent(overview, 'a-tab', 'Anta Overview tab'),
    checkAntaComponent(activity, 'a-tab', 'Anta Activity tab'),
    checkAntaComponent(strip, 'a-tabs', 'Anta report tab strip'),
  ])
  if (!components.every(Boolean)) return failures()
  const sharedStrip = await requireUse(
    'Overview and Activity must belong to the same Anta tab strip.',
    async () =>
      (await strip
        .and(activity.locator('xpath=ancestor::a-tabs[1]'))
        .count()) === 1,
  )
  if (!sharedStrip) return failures()
  for (const name of ['Activity', 'Overview']) {
    await requireUse(
      `The Anta ${name} tab must be associated with its revealed panel.`,
      () => activate(page, name, true),
    )
  }
  return failures()
}
