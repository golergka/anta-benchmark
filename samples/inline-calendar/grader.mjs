// Check the inline date choice and the draft preview, then identify its Anta owner.

function dayChoice(page) {
  const name = /^(?:(?:.*\bJune?\s+)?18(?:th)?(?:\b.*)?|2026-06-18)$/i
  return page
    .getByRole('button', { name })
    .or(page.getByRole('radio', { name }))
    .or(
      page
        .getByRole('gridcell', { name })
        .filter({ hasNot: page.getByRole('button') }),
    )
    .filter({ visible: true })
    .first()
}

export async function behavior({ page, check, failures }) {
  const day = dayChoice(page)
  const preview = (iso) => {
    const labeled = page.getByText(
      new RegExp('^Draft date:\\s*' + iso + '$', 'i'),
    )
    const output = page
      .locator('output,[role="status"],[aria-label*="draft" i]')
      .filter({ hasText: new RegExp('^\\s*' + iso + '\\s*$') })
    return labeled.or(output).filter({ visible: true }).first()
  }
  await check('initial draft', () => preview('2026-06-10').isVisible())
  await check('picking a date updates the draft', async () => {
    await day.click()
    await preview('2026-06-18').waitFor({ state: 'visible' })
    return true
  })
  await check('picked date stays selected', () =>
    day.evaluate(
      (element) =>
        !!element.closest(
          '[aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [selected], :checked',
        ),
    ),
  )
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const day = dayChoice(page)
  if (
    !(await requireUse(
      'The inline date picker must offer June 18.',
      async () => (await day.count()) === 1,
    ))
  )
    return failures()
  const choice = await day.elementHandle()
  try {
    const hosts = page.locator('a-calendar')
    const owner = await hosts.evaluateAll((calendars, day) => {
      for (
        let node = day;
        node;
        node =
          node.assignedSlot ?? node.parentElement ?? node.getRootNode().host
      ) {
        if (node.localName === 'a-calendar') return calendars.indexOf(node)
      }
      return -1
    }, choice)
    if (
      await requireUse(
        'The June 18 choice must belong to an Anta calendar.',
        () => owner >= 0,
      )
    ) {
      await checkAntaComponent(
        hosts.nth(owner),
        'a-calendar',
        'Anta calendar for inline calendar',
      )
    }
  } finally {
    await choice.dispose()
  }
  return failures()
}
