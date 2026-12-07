// Grade whether submitted code meets the `Keep tab actions independent` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

import { waitForVisible } from '../../runner/browser/locators.mjs'
const tab = (page, name) =>
  page
    .getByRole('tab', { name: new RegExp(name) })
    .or(page.getByRole('button', { name, exact: true }))
    .filter({ visible: true })

export async function behavior({ page, check, failures }) {
  const open = tab(page, 'Open'),
    shared = tab(page, 'Shared')
  const pin = (name) =>
    page.getByRole('button', {
      name: new RegExp(`^(?:Pin|Unpin) ${name}(?:$|\\s)`),
    })
  const pinOpen = pin('Open')
  const pinShared = pin('Shared')
  await waitForVisible(open)
  await check(
    'Open is selected initially and both pin states are visible',
    async () =>
      (await open.evaluate(
        (element) =>
          element.matches(':state(selected)') ||
          element.getAttribute('aria-selected') === 'true',
      )) &&
      (await pinOpen.isVisible()) &&
      (await pinShared.isVisible()),
  )
  await check('Selecting Shared changes view', async () => {
    await shared.click()
    await shared
      .and(page.locator(':is(:state(selected), [aria-selected="true"])'))
      .waitFor({ timeout: 1200 })
    return await shared.evaluate(
      (element) =>
        element.matches(':state(selected)') ||
        element.getAttribute('aria-selected') === 'true',
    )
  })
  await check('Pinning inactive Open leaves Shared selected', async () => {
    await pin('Open').click()
    return (
      (await shared.evaluate(
        (element) =>
          element.matches(':state(selected)') ||
          element.getAttribute('aria-selected') === 'true',
      )) && (await pin('Open').getAttribute('aria-pressed')) === 'true'
    )
  })
  await check('Unpinning inactive Open leaves Shared selected', async () => {
    await pin('Open').click()
    return (
      (await shared.evaluate(
        (element) =>
          element.matches(':state(selected)') ||
          element.getAttribute('aria-selected') === 'true',
      )) && (await pin('Open').getAttribute('aria-pressed')) === 'false'
    )
  })
  await check('Pinning Shared leaves Shared selected', async () => {
    await pin('Shared').click()
    return (
      (await shared.evaluate(
        (element) =>
          element.matches(':state(selected)') ||
          element.getAttribute('aria-selected') === 'true',
      )) && (await pin('Shared').getAttribute('aria-pressed')) === 'true'
    )
  })
  await check(
    'Pin controls are not nested inside tab activation controls',
    async () =>
      (await page
        .locator('[role="tab"] button, [role="tab"] [role="button"]')
        .count()) === 0,
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, [/Open/, /Shared/])
  return failures()
}
