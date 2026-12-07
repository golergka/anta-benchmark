// Grade whether submitted code meets the `Preview a schedule` task.

import {
  checkAntaInput,
  labeledInput,
} from '../../runner/browser/input-field.mjs'
import { menuAnchoredTo } from '../../runner/browser/locators.mjs'

const composition = process.env.ANTA_GRADER_CONTEXT_LEVEL === '30'

function scheduleFields(page) {
  const dateName = /^start date$/i
  const timeLabel = page
    .locator('[slot="label"]')
    .and(page.getByText(/^start time$/i))
  const timeHosts = page.locator('a-input-time')
  const time = timeHosts
    .filter({
      has: timeLabel.or(page.getByRole('group', { name: /^start time$/i })),
    })
    .or(timeHosts.and(page.getByLabel(/^start time$/i)))
    .filter({ visible: true })
  const nativeTime = page
    .locator('input[type="time"]')
    .and(page.getByLabel(/^start time$/i))
    .filter({ visible: true })
  const date = labeledInput(page, dateName)
    .or(
      page.getByRole('combobox', { name: dateName }).and(page.locator('input')),
    )
    .or(page.locator('input').and(page.getByLabel(dateName)))
    .filter({ visible: true })
  return { date, time, nativeTime }
}

async function schedulePreview(page) {
  const region = page.getByRole('region', { name: 'Preview' })
  const previewLabel = page
    .getByText('Preview', { exact: true })
    .filter({ visible: true })
  return (await region.count()) ? region : previewLabel.locator('xpath=..')
}

export async function behavior({ page, check, note, failures }) {
  const preview = await schedulePreview(page)
  const { date, time, nativeTime } = scheduleFields(page)
  const values = {}
  async function read(step, expected) {
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    )
    values[step] = (await preview.innerText()).trim()
    return values[step].includes(expected)
  }
  await check('shows the initial schedule', () =>
    read('initial', '2026-12-01 at 09:30'),
  )
  await check('changing the date updates the preview', async () => {
    await date.fill('2026-12-02')
    await date.press('Tab')
    return read('changedDate', '2026-12-02 at 09:30')
  })
  await check('changing the hour updates the preview', async () => {
    if (await nativeTime.count()) {
      await nativeTime.fill('11:30')
    } else {
      await time.locator('[part~="hour"]').fill('11')
    }
    return read('edited', composition ? '2026-12-02 at 11:30' : 'at 11:30')
  })
  await check('reset restores the initial schedule', async () => {
    await page
      .getByRole('button', { name: 'Reset schedule', exact: true })
      .click()
    return read('reset', '2026-12-01 at 09:30')
  })
  note('previews', values)
  note(
    'eventInPreview',
    Object.values(values).some((value) => /\[object \w*Event\]/.test(value)),
  )
  return failures()
}

export async function use({
  page,
  checkAntaComponent,
  requireUse,
  isAnta,
  failures,
}) {
  const { date, time, nativeTime } = scheduleFields(page)
  if (await nativeTime.count()) {
    await requireUse('Start time must use the Anta time input.', () => false)
  } else {
    await checkAntaComponent(time, 'a-input-time', 'Anta time input')
  }
  if (composition) {
    const usingInput = await checkAntaInput(
      page,
      date,
      requireUse,
      checkAntaComponent,
      'Start date field',
    )
    if (usingInput) {
      await requireUse(
        'The Start date field must update the preview through its Anta calendar.',
        async () => {
          await date.click()
          const menus = page
            .locator('a-menu')
            .filter({ has: page.locator('a-calendar') })
          const menu = await menuAnchoredTo(menus, date)
          if (!menu || !(await isAnta(menu, 'a-menu'))) return false
          const calendar = menu.locator('a-calendar').filter({ visible: true })
          await calendar.waitFor({ timeout: 1200 })
          if (!(await isAnta(calendar, 'a-calendar'))) return false
          await calendar.locator('[data-date="2026-12-02"]').click()
          const preview = await schedulePreview(page)
          const updated = preview.filter({ hasText: '2026-12-02 at 09:30' })
          await updated.waitFor({ timeout: 1200 })
          return (await updated.innerText()).includes('2026-12-02 at 09:30')
        },
      )
    }
  }
  return failures()
}
