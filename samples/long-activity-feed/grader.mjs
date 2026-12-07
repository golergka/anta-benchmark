// Grade filtering, bounded mounting, and navigation in a long activity log.

import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'

export async function behavior({ page, check, failures }) {
  const count = (number) =>
    page
      .getByText(
        new RegExp(
          `(?:\\b${number === 5000 ? '5,?000' : '2,?500'}\\s*(?:matching\\s*)?(?:events|results|entries)\\b|\\b(?:events|results|entries)\\s*[:=-]?\\s*${number === 5000 ? '5,?000' : '2,?500'}\\b)`,
          'i',
        ),
      )
      .first()
  await check('initial event count', () => count(5000).isVisible())
  await check('mounted rows are bounded', async () => {
    const rows = await page.locator('body').evaluate((body) => {
      const hasEvent = (element) =>
        /\b(?:Alpha|Beta)\b/i.test(element.textContent || '') &&
        /\b\d+\b/.test(element.textContent || '')
      return [...body.querySelectorAll('*')].filter(
        (element) => hasEvent(element) && ![...element.children].some(hasEvent),
      ).length
    })
    return rows > 0 && rows < 100
  })
  await check('filter Alpha events', async () => {
    const native = page.locator('select').filter({ visible: true }).first()
    const simple = page.locator('a-input').filter({ visible: true }).first()
    if (await native.count()) {
      await native.selectOption({ label: 'Alpha' })
    } else if (await simple.count()) {
      await simple.click()
      await page
        .getByText('Alpha', { exact: true })
        .filter({ visible: true })
        .last()
        .click()
    } else {
      const root = page
        .locator(':is(a-button, button, [role="button"]) + a-menu')
        .first()
      await root.locator('xpath=preceding-sibling::*[1]').click()
      await root.getByRole('menuitem', { name: 'Team', exact: true }).click()
      await page
        .getByText('Alpha', { exact: true })
        .filter({ visible: true })
        .first()
        .click()
      await page.keyboard.press('Escape')
      await page.keyboard.press('Escape')
    }
    await count(2500).waitFor({ state: 'visible' })
    return true
  })
  await check('show event 4001', async () => {
    await page.getByRole('button', { name: 'Show event 4001' }).click()
    await page
      .getByText(/^(?:Event\s*#?|#)?4,?001\b/i)
      .first()
      .waitFor({ state: 'visible', timeout: 4000 })
    return true
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await checkAntaComponent(
    page.locator('a-virtual-scroll'),
    'a-virtual-scroll',
    'Anta virtual activity list',
  )
  await checkAntaComponent(
    page.locator(':is(a-button, button, [role="button"]) + a-menu').first(),
    'a-menu',
    'Anta faceted filter menu',
  )
  await requireUse('Expected SelectFaceted from @antadesign/anta.', () =>
    usesAntaJsx('SelectFaceted', '@antadesign/anta'),
  )
  return failures()
}
