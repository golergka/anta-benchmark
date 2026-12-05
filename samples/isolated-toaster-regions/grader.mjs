// Grade whether submitted code meets the `Separate activity and settings notices` task.

import {
  attachedAndPainted,
  waitForVisible,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const activityMessage = page
    .getByText('Activity synced', { exact: true })
    .first()
  const settingsMessages = page.getByText('Settings saved', { exact: true })
  const settingsMessage = settingsMessages.last()
  const dismiss = page
    .locator('body *')
    .filter({ has: settingsMessage })
    .filter({ has: page.getByRole('button', { name: /dismiss|close/i }) })
    .last()
    .getByRole('button', { name: /dismiss|close/i })
  const save = page.getByRole('button', { name: 'Save settings', exact: true })
  await check('only the activity notice is initially present', async () => {
    await waitForVisible(activityMessage)
    return (
      (await attachedAndPainted(activityMessage)) &&
      !(await attachedAndPainted(settingsMessage))
    )
  })
  await check('save adds only settings notice', async () => {
    await save.click()
    await waitForVisible(settingsMessage)
    return (
      (await settingsMessages.count()) === 1 &&
      (await attachedAndPainted(settingsMessage)) &&
      (await attachedAndPainted(activityMessage)) &&
      (await activityMessage.evaluate(
        (activity, settings) => {
          const region = activity.closest('a-toaster, [role="region"], section')
          return !!region && !region.contains(settings)
        },
        await settingsMessage.elementHandle(),
      ))
    )
  })
  await check('settings dismissal preserves activity', async () => {
    await dismiss.click()
    await settingsMessage.waitFor({ state: 'hidden' })
    return await attachedAndPainted(activityMessage)
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const toasters = page.locator('a-toaster')
  await Promise.all([
    checkAntaComponent(toasters.first(), 'a-toaster', 'first Anta toaster'),
    checkAntaComponent(toasters.nth(1), 'a-toaster', 'second Anta toaster'),
  ])
  return failures()
}
