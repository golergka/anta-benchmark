// Grade selection and range changes on the service trend chart.

import { usesAntaJsx, usesAntaCall } from '../../runner/browser/anta-jsx.mjs'
import { selectionField } from '../../runner/browser/select-field.mjs'

export async function behavior({ page, check, failures }) {
  const chart = page
    .locator('a-plot-surface canvas')
    .or(page.getByRole('img', { name: /trend|chart/i }))
    .filter({ visible: true })
    .first()
  async function image() {
    await page.mouse.move(1, 1)
    await page.waitForTimeout(400)
    const drawing = await chart.evaluate((element) => {
      if (element.localName === 'svg') return element.innerHTML
      if (element instanceof HTMLCanvasElement) return element.toDataURL()
      return null
    })
    return drawing ?? (await chart.screenshot()).toString('base64')
  }
  await check('selecting Worker changes chart', async () => {
    const original = await image()
    await selectionField(page, 'Service').choose('Worker')
    return (await image()) !== original
  })
  let selected
  await check('zoom changes range', async () => {
    selected = await image()
    await page.getByRole('button', { name: 'Zoom in' }).click()
    return (await image()) !== selected
  })
  await check('reset restores range', async () => {
    await page.getByRole('button', { name: 'Reset range' }).click()
    return (await image()) === selected
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await checkAntaComponent(
    page.locator('a-card').filter({ hasText: 'Service trends' }),
    'a-card',
    'Anta service card',
  )
  await checkAntaComponent(
    page.locator('a-menu').first(),
    'a-menu',
    'Anta service selector',
  )
  await checkAntaComponent(
    page.locator('a-plot-surface'),
    'a-plot-surface',
    'Anta plot surface',
  )
  await requireUse('Expected Select from @antadesign/anta.', () =>
    usesAntaJsx('Select', '@antadesign/anta'),
  )
  await requireUse('Expected Plot from @antadesign/plot.', () =>
    usesAntaJsx('Plot', '@antadesign/plot'),
  )
  await requireUse('Expected Plot line series.', () =>
    usesAntaCall('line', '@antadesign/plot'),
  )
  await requireUse('Expected Plot area series.', () =>
    usesAntaCall('area', '@antadesign/plot'),
  )
  await requireUse('Expected Plot scatter series.', () =>
    usesAntaCall('scatter', '@antadesign/plot'),
  )
  await requireUse('Expected Plot rule series.', () =>
    usesAntaCall('rule', '@antadesign/plot'),
  )
  return failures()
}
