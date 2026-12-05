// Grade whether submitted code meets the `Alert preview` task.

import { waitForVisible } from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const name = { name: 'Email alerts', exact: true }
  const control = page
    .getByRole('switch', name)
    .or(page.getByRole('checkbox', name))
  const isChecked = (expected) =>
    control.evaluate(
      (element, checked) =>
        typeof element.checked === 'boolean'
          ? element.checked === checked
          : element.getAttribute('aria-checked') === String(checked),
      expected,
    )
  const showsAlerts = async (enabled) => {
    const state = enabled ? 'enabled|on' : 'disabled|off'
    const pattern = new RegExp(
      `^(?:(?:Alert preview:|Email alerts(?: are|:))\\s*)?(?:${state})[.!]?$`,
      'i',
    )
    const preview = page.getByText(pattern).filter({ visible: true }).first()
    await waitForVisible(preview)
    return (await preview.isVisible()) && (await isChecked(enabled))
  }
  await check('starts disabled', () => showsAlerts(false))
  await check('enabling updates preview', async () => {
    await control.click()
    return showsAlerts(true)
  })
  await check('disabling updates preview', async () => {
    if (!(await isChecked(true))) return false
    await control.click()
    return showsAlerts(false)
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const name = { name: 'Email alerts', exact: true }
  const control = page
    .getByRole('switch', name)
    .or(page.getByRole('checkbox', name))
  const host = page
    .locator('a-switch')
    .and(control)
    .or(page.locator('a-switch').filter({ has: control }))
  await checkAntaComponent(host, 'a-switch', 'Anta switch for switch preview')
  return failures()
}
