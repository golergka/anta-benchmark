// Grade whether submitted code meets the `Choose or adjust a budget limit` task.

import { menuAnchoredTo, visibleText } from '../../runner/browser/locators.mjs'

const composition = process.env.ANTA_GRADER_CONTEXT_LEVEL === '30'

function presetFields(page) {
  const picker = page.getByRole('combobox', { name: /Budget preset/i })
  const native = picker.and(page.locator('select')).filter({ visible: true })
  const presetLabel = page
    .locator('[slot="label"]')
    .and(page.getByText('Budget preset', { exact: true }))
  const antaTrigger = page
    .locator('a-input')
    .filter({ has: presetLabel })
    .locator('button[part~="input"]')
  const trigger = page
    .getByRole('button', { name: /Budget preset/i })
    .or(picker.and(page.locator(':not(select)')))
    .or(antaTrigger)
    .filter({ visible: true })
  return { native, trigger }
}

async function standardOption(page, trigger) {
  const menu = await menuAnchoredTo(page.locator('a-menu'), trigger)
  return visibleText(menu ?? page, 'Standard')
}

export async function behavior({ page, check, note, failures }) {
  const slider = page.getByRole('slider', { name: 'Budget limit' })
  const summary = page
    .getByText(/^Limit:\s*/)
    .filter({ visible: true })
    .first()
  const { native, trigger } = presetFields(page)
  const values = {}
  async function read(step, expected) {
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    )
    values[step] = (await summary.textContent()).trim()
    return values[step] === `Limit: ${expected}`
  }
  await check('starts at 20', () => read('initial', 20))
  await check('selecting Standard sets the limit to 50', async () => {
    if (await native.count()) {
      await native.selectOption({ label: 'Standard' })
    } else {
      await trigger.click()
      await (await standardOption(page, trigger)).click()
    }
    return read('preset', 50)
  })
  await check(
    'adjusting the slider increases the selected limit to 55',
    async () => {
      await slider.press('ArrowRight')
      return read('adjusted', 55)
    },
  )
  await check('reset restores 20', async () => {
    await page
      .getByRole('button', { name: 'Reset budget', exact: true })
      .click()
    return read('reset', 20)
  })
  note('summaries', values)
  note(
    'eventInSummary',
    Object.values(values).some((value) => /\[object \w*Event\]/.test(value)),
  )
  return failures()
}

export async function use({
  page,
  checkAntaComponent,
  isAnta,
  requireUse,
  failures,
}) {
  const slider = page.getByRole('slider', { name: 'Budget limit' })
  const host = page
    .locator('a-slider')
    .and(slider)
    .or(page.locator('a-slider').filter({ has: slider }))
  await checkAntaComponent(host, 'a-slider', 'Anta slider for budget presets')
  if (composition) {
    await requireUse(
      'The Budget preset picker must use an Anta Select menu.',
      async () => {
        const { native, trigger } = presetFields(page)
        if (await native.count()) return false
        await trigger.click()
        const menu = await menuAnchoredTo(page.locator('a-menu'), trigger)
        if (!menu || !(await isAnta(menu, 'a-menu'))) return false
        const option = visibleText(menu, 'Standard')
        await option.waitFor({ timeout: 1200 })
        const row = menu
          .locator('a-menu-item')
          .filter({
            has: visibleText(page, 'Standard'),
          })
          .or(menu.locator('a-menu-item').and(option))
        return (await row.count()) === 1 && (await isAnta(row, 'a-menu-item'))
      },
    )
  }
  return failures()
}
