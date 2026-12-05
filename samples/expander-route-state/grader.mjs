// Grade whether submitted code meets the `Link report disclosures to the URL` task.

import { navigate } from '../../runner/browser/browser.mjs'

export async function behavior({ page, check, failures }) {
  const control = (name) =>
    page
      .getByRole('button', { name, exact: true })
      .or(
        page
          .locator('summary')
          .filter({ hasText: new RegExp(`^${name}$`, 'i') }),
      )
      .or(
        page
          .locator('a-expander-summary')
          .filter({ hasText: new RegExp(`^${name}$`, 'i') }),
      )
      .first()
  const open = async (name) =>
    control(name).evaluate((element) => {
      const host = element.closest('details, a-expander')
      if (host?.tagName === 'DETAILS') return host.open
      if (host?.tagName === 'A-EXPANDER')
        return host.getAttribute('state') === 'open'
      return element.getAttribute('aria-expanded') === 'true'
    })
  await check(
    'Details selection updates the section URL and panel',
    async () => {
      await control('Details').click()
      await page.waitForFunction(
        () => new URL(location.href).searchParams.get('section') === 'details',
      )
      return (await open('Details')) && !(await open('Summary'))
    },
  )
  await check('A clean summary URL reload opens only Summary', async () => {
    await page.evaluate(() => history.replaceState({}, '', '?section=summary'))
    await navigate(() => page.reload({ waitUntil: 'domcontentloaded' }))
    return (await open('Summary')) && !(await open('Details'))
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.locator('a-expander').first(),
    'a-expander',
    'Anta report expander',
  )
  return failures()
}
