// Grade facet selection, chip removal, and filtered project rows.
import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'

function controls(page, note = () => {}) {
  const root = page
    .locator(':is(a-button, button, [role="button"]) + a-menu')
    .first()
  const trigger = root.locator('xpath=preceding-sibling::*[1]')
  const native = (facet) =>
    page.locator('select').and(page.getByLabel(new RegExp(`^${facet}$`, 'i')))
  const field = (facet) =>
    page.locator('a-input').filter({
      has: page
        .locator('[slot="label"]')
        .and(page.getByText(new RegExp(`^${facet}$`, 'i'))),
    })
  const chip = (facet, value) =>
    page.getByRole('button', {
      name: new RegExp(
        `remove.*${facet}.*${value}|remove.*${value}.*${facet}`,
        'i',
      ),
    })
  async function open(facet) {
    if (await native(facet).count()) return 'native'
    if (await field(facet).count()) {
      await field(facet).click()
      return 'select'
    }
    await trigger.click()
    await root
      .getByRole('menuitem', { name: new RegExp(`^${facet}(?:\\s|$)`, 'i') })
      .click()
    return 'faceted'
  }
  async function choose(facet, option) {
    const kind = await open(facet)
    if (kind === 'native') {
      const select = native(facet)
      if (await select.evaluate((el) => el.multiple)) {
        const current = await select.evaluate((el) =>
          [...el.selectedOptions].map((o) => o.label),
        )
        await select.selectOption(
          [...current, option].map((label) => ({ label })),
        )
      } else await select.selectOption({ label: option })
    } else {
      await page
        .locator('a-menu')
        .filter({ visible: true })
        .getByText(option, { exact: true })
        .filter({ visible: true })
        .last()
        .click()
      await page.waitForTimeout(150)
      await page.getByRole('heading', { name: 'Projects', exact: true }).click()
    }
    await page.waitForTimeout(100)
  }
  async function reflected() {
    const kind = await open('Team')
    if (kind === 'native')
      return native('Team').evaluate(
        (el) =>
          [...el.selectedOptions].map((o) => o.label).join(',') === 'Beta',
      )
    const alpha = page
      .getByRole('menuitemcheckbox', { name: /Alpha/ })
      .filter({ visible: true })
    const beta = page
      .getByRole('menuitemcheckbox', { name: /Beta/ })
      .filter({ visible: true })
    const state = async (locator) =>
      (await locator.getAttribute('aria-checked')) ??
      (await locator.getAttribute('aria-selected'))
    const ok =
      (await state(alpha)) === 'false' && (await state(beta)) === 'true'
    await page.getByRole('heading', { name: 'Projects', exact: true }).click()
    return ok
  }
  async function rows(expected) {
    note(
      `rows-${expected.join('-')}`,
      await page
        .getByRole('listitem')
        .filter({ visible: true })
        .allTextContents(),
    )
    for (const name of ['Atlas', 'Beacon', 'Cedar']) {
      if (
        (await page
          .getByRole('listitem')
          .filter({ hasText: new RegExp(name, 'i'), visible: true })
          .count()) >
          0 !==
        expected.includes(name)
      )
        return false
    }
    return true
  }
  return { root, choose, chip, reflected, rows }
}
export async function behavior({ page, check, note, failures }) {
  const { choose, chip, reflected, rows } = controls(page, note)
  await check('single facet filters results', async () => {
    await choose('Status', 'Open')
    return rows(['Atlas', 'Beacon'])
  })
  await check('multiple facet filters results', async () => {
    await choose('Team', 'Alpha')
    return rows(['Atlas'])
  })
  await check('multiple teams can be selected', async () => {
    await choose('Team', 'Beta')
    return rows(['Atlas', 'Beacon'])
  })
  await check('removing chip preserves other selection', async () => {
    await chip('Team', 'Alpha').click()
    await page.waitForTimeout(100)
    return (
      (await rows(['Beacon'])) &&
      (await chip('Team', 'Beta').isVisible()) &&
      (await chip('Status', 'Open').isVisible())
    )
  })
  await check('facet editor reflects chip removal', () => reflected())
  await check('removed selection stays cleared', async () => {
    if (!(await chip('Team', 'Beta').isVisible())) return false
    await chip('Team', 'Beta').click()
    await page.waitForTimeout(100)
    return rows(['Atlas', 'Beacon'])
  })
  return failures()
}
export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const { root, choose, chip } = controls(page)
  const composed = await usesAntaJsx('SelectFaceted')
  await requireUse(
    'Expected Anta SelectFaceted JSX composition.',
    () => composed,
  )
  if (composed) {
    await checkAntaComponent(root, 'a-menu', 'Faceted filter menu')
    await root.locator('xpath=preceding-sibling::*[1]').click()
    await root.getByRole('menuitem', { name: /^Status(?:\s|$)/i }).click()
    await page
      .locator('a-menu')
      .filter({ visible: true })
      .getByText('Open', { exact: true })
      .last()
      .click()
    await page.waitForTimeout(150)
  } else {
    await choose('Status', 'Open')
  }
  await checkAntaComponent(
    page.locator('a-tag').filter({ has: chip('Status', 'Open') }),
    'a-tag',
    'Selected filter Tag',
  )
  return failures()
}
