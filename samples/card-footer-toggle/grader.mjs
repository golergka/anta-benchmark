// Grade whether submitted code meets the `Stateful Card footer action` task.

import {
  visibleText,
  waitForVisible,
  attachedAndPainted,
  hasOne,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const heading = visibleText(page, 'Backup options'),
    description = visibleText(page, 'Choose where backups are stored')
  const daily = visibleText(page, 'Daily snapshots'),
    weekly = visibleText(page, 'Weekly snapshots')
  const action = page
    .getByRole('button', { name: /^(Show|Hide) details$/i })
    .filter({ visible: true })
  await check(
    'existing heading and description remain',
    async () =>
      (await attachedAndPainted(heading)) &&
      (await attachedAndPainted(description)),
  )
  const detailsHidden = async () =>
    !(await attachedAndPainted(daily)) && !(await attachedAndPainted(weekly))
  await check('details start hidden', detailsHidden)
  await check('first activation reveals both options', async () => {
    await action.click()
    await waitForVisible(daily)
    await waitForVisible(weekly)
    return (
      (await attachedAndPainted(daily)) && (await attachedAndPainted(weekly))
    )
  })
  await check('second activation hides both options', async () => {
    await action.click()
    return detailsHidden()
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const heading = visibleText(page, 'Backup options')
  const action = page
    .getByRole('button', { name: /^(Show|Hide) details$/i })
    .filter({ visible: true })
  const card = page.locator('a-card').filter({ has: heading }).first()
  const footer = card.locator('a-card-footer')
  await Promise.all([
    checkAntaComponent(card, 'a-card', 'Anta card containing the heading'),
    requireUse('The card footer must contain the toggle action.', () =>
      hasOne(footer.filter({ has: action })),
    ),
  ])
  return failures()
}
