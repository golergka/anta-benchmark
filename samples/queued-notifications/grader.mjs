// Grade whether submitted code meets the `Dismiss two durable notifications independently` task.

import {
  attachedAndPainted,
  visibleText,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const save = page.getByRole('button', { name: /^Save(?: form)?$/i })
  const first = visibleText(page, 'Profile saved')
  const second = visibleText(page, 'Audit queued')
  const dismiss = page.getByRole('button', { name: /\b(?:dismiss|close)\b/i })
  const closeFor = (title) =>
    page
      .locator('body *')
      .filter({ has: title })
      .filter({ has: dismiss })
      .last()
      .getByRole('button', { name: /\b(?:dismiss|close)\b/i })
  await check('Save shows two notices', async () => {
    await save.click()
    await Promise.all([
      first.waitFor({ state: 'visible' }),
      second.waitFor({ state: 'visible' }),
    ])
    return (
      (await attachedAndPainted(first)) && (await attachedAndPainted(second))
    )
  })
  await check('The first notice dismisses independently', async () => {
    await closeFor(first).click()
    await first.waitFor({ state: 'hidden' })
    return attachedAndPainted(second)
  })
  await check('The second notice dismisses independently', async () => {
    await closeFor(second).click()
    await second.waitFor({ state: 'hidden' })
    return !(await attachedAndPainted(second))
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.locator('a-toaster'),
    'a-toaster',
    'Anta toaster for queued notifications',
  )
  return failures()
}
