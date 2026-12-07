// Grade the filter, mounted event rows, and visibility of the requested event.

import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'
import { menuAnchoredTo } from '../../runner/browser/locators.mjs'

const eventText =
  /(?:\b(?:Event\s*)?#?\d[\d,]*\b.*\b(?:Alpha|Beta)\b|\b(?:Alpha|Beta)\b.*?(?:#|\b)\d[\d,]*\b)/i
const count = (page, amount) => {
  const number = amount.toLocaleString('en-US').replace(',', '[,\\s]?')
  return page
    .getByText(
      new RegExp(
        '^(?!.*\\b(?:Alpha|Beta)\\b.*\\bEvent\\b)(?!.*\\bEvent\\s*#?\\d).*\\b' +
          number +
          '\\b.*$',
        'i',
      ),
    )
    .filter({ visible: true })
    .first()
}
async function filterControl(page) {
  const combo = page.getByRole('combobox').filter({ visible: true }).first()
  if (await combo.count()) return combo
  const named = page.getByRole('button', { name: /filter|team/i }).first()
  if (await named.count()) return named
  return page
    .locator('[aria-haspopup="menu"], [aria-haspopup="dialog"]')
    .filter({ visible: true })
    .first()
}

async function selectTeam(page, name) {
  const label = new RegExp(`^${name}$`, 'i')
  const native = page
    .locator('select')
    .filter({
      has: page.locator('option').filter({ hasText: label }),
      visible: true,
    })
    .first()
  if (await native.count()) return native.selectOption({ label: name })
  const option = page
    .getByRole('radio', { name: label })
    .or(page.getByRole('button', { name: label }))
    .or(page.getByRole('checkbox', { name: label }))
    .filter({ visible: true })
  if (await option.count()) return option.first().click()
  await (await filterControl(page)).click()
  const team = page.getByRole('menuitem', { name: /^Team\b/i })
  if (await team.count()) await team.click()
  await page
    .getByText(name, { exact: true })
    .filter({ visible: true })
    .last()
    .click()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
}

async function mountedTeams(page) {
  return page.locator('body').evaluate((body, pattern) => {
    const event = new RegExp(pattern, 'i')
    const isRow = (element) => event.test(element.textContent)
    return [...body.querySelectorAll('*')]
      .filter((element) => isRow(element) && ![...element.children].some(isRow))
      .map((row) => row.textContent.match(/\b(Alpha|Beta)\b/i)[1].toLowerCase())
  }, eventText.source)
}

export async function behavior({ page, check, failures }) {
  await check('initial event count', () => count(page, 5000).isVisible())
  await check('mounted rows are bounded', async () => {
    const rows = await mountedTeams(page)
    return rows.length > 0 && rows.length < 100
  })
  for (const name of ['Beta', 'Alpha']) {
    await check(`filter ${name} events`, async () => {
      await selectTeam(page, name)
      await count(page, 2500).waitFor({ state: 'visible' })
      const rows = await mountedTeams(page)
      return (
        rows.length > 0 &&
        rows.length < 100 &&
        rows.every((team) => team === name.toLowerCase())
      )
    })
  }
  await check('show event 4001', async () => {
    const list = await page
      .getByText(eventText)
      .filter({ visible: true })
      .first()
      .evaluateHandle((row) => {
        for (
          let parent = row.parentElement;
          parent;
          parent = parent.parentElement
        ) {
          if (
            parent.matches(
              'a-virtual-scroll, [role=feed], [role=list], [role=grid], ul, ol, table',
            ) ||
            /auto|scroll/.test(getComputedStyle(parent).overflowY)
          )
            return parent
        }
        return row.parentElement
      })
    try {
      await page.getByRole('button', { name: 'Show event 4001' }).click()
      const event = page
        .getByText(
          /^(?!.*\b(?:show|jumped|moved|scrolled)\b)(?=.*\b4,?001\b)(?=.*\bAlpha\b).*$/i,
        )
        .and(
          page.locator(
            ':not(button, [role=button], [role=status], [aria-live])',
          ),
        )
        .filter({ visible: true })
        .first()
      await event.waitFor({ state: 'visible', timeout: 4000 })
      // A virtual list may keep offscreen rows mounted for overscan.
      return await event.evaluate((element, owner) => {
        if (
          !owner?.contains(element) ||
          element.closest('button, [role=button], [role=status]')
        )
          return false
        return new Promise((resolve) => {
          const observer = new IntersectionObserver(([entry]) => {
            observer.disconnect()
            resolve(entry.isIntersecting && entry.intersectionRect.height > 0)
          })
          observer.observe(element)
        })
      }, list)
    } finally {
      await list.dispose()
    }
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const list = page
    .locator('a-virtual-scroll')
    .filter({ hasText: eventText, visible: true })
  await checkAntaComponent(
    list,
    'a-virtual-scroll',
    'Anta virtual activity list',
  )
  const control = await filterControl(page)
  const menu = await menuAnchoredTo(
    page
      .locator('a-menu')
      .filter({ has: page.getByText('Team', { exact: true }) }),
    control,
  )
  if (menu) await checkAntaComponent(menu, 'a-menu', 'Anta faceted filter menu')
  else
    await requireUse(
      'Expected the Team filter control to open an Anta faceted menu.',
      () => false,
    )
  await requireUse('Expected SelectFaceted from @antadesign/anta.', () =>
    usesAntaJsx('SelectFaceted', '@antadesign/anta'),
  )
  return failures()
}
