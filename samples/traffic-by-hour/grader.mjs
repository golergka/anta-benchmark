// Grade view switching and hover details in the hourly traffic charts.

import { usesAntaJsx, usesAntaCall } from '../../runner/browser/anta-jsx.mjs'

export async function behavior({ page, check, failures }) {
  const plot = page.locator('a-plot-surface')
  const bars = page.getByLabel(/bar chart/i)
  const heatmap = page.getByLabel(/heatmap.*(?:request|chart|hour)/i)
  const visible = (locator) => locator.filter({ visible: true })
  const chart = (view) => visible(plot.or(view)).first()
  async function hasDetails() {
    return (
      (await visible(
        page.getByText(/\bHour\s*[0-5]\b[^\d]{1,8}(?:20|30|40|50|60|70)\b/i),
      ).count()) > 0
    )
  }
  async function hoverDetails(view) {
    const surface = chart(view)
    const mark = visible(surface.locator('[aria-label^="Hour "]')).first()
    if (await mark.count()) {
      await mark.hover()
      await page.waitForTimeout(350)
      if (await hasDetails()) return true
    }
    const box = await surface.boundingBox()
    if (!box) return false
    for (let x = 0.15; x < 0.9; x += 0.1) {
      for (let y = 0.2; y < 0.85; y += 0.2) {
        await page.mouse.move(box.x + box.width * x, box.y + box.height * y)
        await page.waitForTimeout(60)
        if (await hasDetails()) return true
      }
    }
    return false
  }
  await check('bars view appears', () => chart(bars).isVisible())
  await check('bars show hover details', () => hoverDetails(bars))
  await check('heatmap view appears', async () => {
    await page
      .getByRole('tab', { name: 'Heatmap', exact: true })
      .or(page.getByRole('button', { name: 'Heatmap', exact: true }))
      .filter({ visible: true })
      .click()
    return (
      (await visible(plot.or(heatmap)).count()) === 1 &&
      !(await visible(bars).count())
    )
  })
  await check('heatmap shows hover details', () => hoverDetails(heatmap))
  return failures()
}
export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await checkAntaComponent(
    page.locator('a-tabs'),
    'a-tabs',
    'Anta traffic tabs',
  )
  await checkAntaComponent(
    page.locator('a-plot-surface').first(),
    'a-plot-surface',
    'Anta traffic plot surface',
  )
  await requireUse('Expected TabPanel from @antadesign/anta.', () =>
    usesAntaJsx('TabPanel', '@antadesign/anta'),
  )
  await requireUse('Expected Plot from @antadesign/plot.', () =>
    usesAntaJsx('Plot', '@antadesign/plot'),
  )
  await requireUse('Expected Plot bar series.', () =>
    usesAntaCall('bar', '@antadesign/plot'),
  )
  await requireUse('Expected Plot rect series.', () =>
    usesAntaCall('rect', '@antadesign/plot'),
  )
  return failures()
}
