// Grade whether submitted code meets the `Keep the Activity route while filtering` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

import { labeledInput } from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, failures }) {
  const activity = page.getByRole('tab', { name: /^Activity$/i })
  const filter = labeledInput(page, /^Filter\b/i)
  const records = page
    .getByRole('article')
    .or(page.getByRole('listitem'))
    .filter({ visible: true })
  const route = () => new URL(page.url()).searchParams.get('view')
  const selected = () =>
    activity.evaluate(
      (element) =>
        element.matches(':state(selected),[selected]') ||
        element.getAttribute('aria-selected') === 'true',
    )
  const onActivity = await check(
    'Activity selection updates its route view',
    async () => {
      await activity.click()
      return route() === 'activity' && (await selected())
    },
  )
  await check('The unrelated filter preserves Activity', async () => {
    if (!onActivity) return false
    const before = await records.allTextContents()
    const matching = before.filter((text) => /error/i.test(text))
    if (matching.length === 0 || matching.length === before.length) return false
    await filter.fill('error')
    const after = await records.allTextContents()
    return (
      route() === 'activity' &&
      (await selected()) &&
      after.length === matching.length &&
      after.every((text) => matching.includes(text))
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, ['Overview', 'Activity'])
  return failures()
}
