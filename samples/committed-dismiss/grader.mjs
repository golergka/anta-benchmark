// Grade whether submitted code meets the `Two-step Banner dismissal` task.

import {
  attachedAndPainted,
  visibleText,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const notice = visibleText(page, 'Draft saved locally')
  const dismiss = page.getByRole('button', { name: 'Dismiss', exact: true })
  const name = page.getByRole('textbox', {
    name: 'Workspace name',
    exact: true,
  })
  const save = page
    .getByRole('button', { name: 'Save preferences', exact: true })
    .or(page.locator('a-button').and(visibleText(page, 'Save preferences')))
  const pending = await check('dismiss is only a request', async () => {
    if (!(await attachedAndPainted(notice))) return false
    await dismiss.click()
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    )
    return await attachedAndPainted(notice)
  })
  const visibleUntilSave = await check(
    'unrelated change keeps notice',
    async () => {
      if (!pending) return false
      await name.fill('New workspace')
      return await attachedAndPainted(notice)
    },
  )
  await check('save closes the requested notice', async () => {
    if (!visibleUntilSave) return false
    await save.click()
    await notice.first().waitFor({ state: 'hidden' })
    await name.fill('Another workspace')
    return !(await attachedAndPainted(notice))
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.locator('a-banner').filter({ hasText: 'Draft saved locally' }),
    'a-banner',
    'Anta Draft saved locally banner',
  )
  return failures()
}
