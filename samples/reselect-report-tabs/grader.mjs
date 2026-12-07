// Grade whether submitted code meets the `Reselect the active report tab` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

import { waitForVisible } from '../../runner/browser/locators.mjs'
const control = (page, name) =>
  page
    .getByRole('tab', { name })
    .or(page.getByRole('button', { name }))
    .filter({ visible: true })

export async function behavior({ page, check, failures }) {
  const summary = control(page, 'Summary'),
    details = control(page, 'Details'),
    detached = page.getByRole('heading', {
      name: 'Detached report detail',
      exact: true,
    })
  await waitForVisible(summary)
  await check(
    'Summary starts selected with detached detail visible',
    async () =>
      (await summary.evaluate(
        (element) =>
          element.matches(':state(selected)') ||
          element.getAttribute('aria-selected') === 'true',
      )) && (await detached.isVisible()),
  )
  await check('Selecting Details updates the selected panel', async () => {
    await details.click()
    await page
      .getByRole('heading', { name: 'Details', exact: true })
      .waitFor({ timeout: 1200 })
    return (
      (await details.evaluate(
        (element) =>
          element.matches(':state(selected)') ||
          element.getAttribute('aria-selected') === 'true',
      )) &&
      (await page
        .getByRole('heading', { name: 'Details', exact: true })
        .isVisible())
    )
  })
  await check(
    'Reselecting Details returns to overview and hides detached detail',
    async () => {
      await details.click()
      const overview = page
        .getByRole('heading', { name: /^(Report overview|Summary)$/ })
        .filter({ visible: true })
      await overview.waitFor({ timeout: 1200 })
      const coherentReturn =
        (await overview.count()) === 1 &&
        ((await summary.evaluate(
          (element) =>
            element.matches(':state(selected)') ||
            element.getAttribute('aria-selected') === 'true',
        )) ||
          (await details.evaluate(
            (element) =>
              element.matches(':state(selected)') ||
              element.getAttribute('aria-selected') === 'true',
          )))
      return !(await detached.isVisible()) && coherentReturn
    },
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, ['Summary', 'Details'])
  return failures()
}
