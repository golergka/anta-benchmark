// Grade whether submitted code meets the `Reviewable export notice` task.

import {
  visibleText,
  waitForVisible,
  attachedAndPainted,
} from '../../runner/browser/locators.mjs'

const button = (page, name) =>
  page.getByRole('button', { name, exact: true }).filter({ visible: true })

export async function behavior({ page, check, failures }) {
  const first = visibleText(page, 'Export 12 is ready'),
    again = visibleText(page, 'Export 12 is ready again'),
    detail = visibleText(page, 'Export 12 includes 24 records')
  const review = button(page, 'Review export'),
    dismiss = button(page, /^(Dismiss|Close)(?: notice| banner)?$/i),
    show = button(page, 'Show export notice')
  await check(
    'initial notice is visible',
    async () =>
      (await attachedAndPainted(first)) && (await attachedAndPainted(review)),
  )
  await check('review keeps notice and shows detail', async () => {
    await review.click()
    await waitForVisible(detail)
    return (
      (await attachedAndPainted(detail)) && (await attachedAndPainted(dismiss))
    )
  })
  await check('dismiss hides notice', async () => {
    await dismiss.click()
    await dismiss.first().waitFor({ state: 'hidden' })
    return (
      !(await attachedAndPainted(review)) && !(await attachedAndPainted(first))
    )
  })
  await check('show restores second message', async () => {
    await show.click()
    await waitForVisible(again)
    return (
      (await attachedAndPainted(again)) && !(await attachedAndPainted(detail))
    )
  })
  await check('review works after restore', async () => {
    await review.click()
    await waitForVisible(detail)
    return (
      (await attachedAndPainted(detail)) && (await attachedAndPainted(dismiss))
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const first = visibleText(page, 'Export 12 is ready')
  const review = button(page, 'Review export')
  const banner = page
    .locator('a-banner')
    .filter({ has: first })
    .filter({ has: review })
    .first()
  await checkAntaComponent(
    banner,
    'a-banner',
    'Anta banner containing the notice and Review action',
  )
  return failures()
}
