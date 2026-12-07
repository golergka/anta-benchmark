// Grade the data-coordinate annotation and the app-owned surface resize drawing.

import { usesAntaJsx, usesAntaCall } from '../../runner/browser/anta-jsx.mjs'

export async function behavior({ page, check, note, failures }) {
  const surfaces = page.locator('a-plot-surface')
  const chart = surfaces.first().locator('canvas.plot-canvas')
  async function centroid(surface, channel) {
    const png = await surface.screenshot()
    return await page.evaluate(
      async ({ data, channel }) => {
        const image = new Image()
        image.src = `data:image/png;base64,${data}`
        await image.decode()
        const canvas = document.createElement('canvas')
        canvas.width = image.width
        canvas.height = image.height
        const context = canvas.getContext('2d')
        context.drawImage(image, 0, 0)
        const { width, height } = canvas
        const pixels = context.getImageData(0, 0, width, height).data
        let sumX = 0,
          sumY = 0,
          count = 0
        let left = width,
          right = 0,
          top = height,
          bottom = 0
        for (let y = 0; y < height; y++)
          for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4
            if (
              pixels[i + channel] > 145 &&
              pixels[i + channel] > 1.8 * pixels[i + ((channel + 1) % 3)] &&
              pixels[i + channel] > 1.8 * pixels[i + ((channel + 2) % 3)] &&
              pixels[i + 3] > 200
            ) {
              sumX += x
              sumY += y
              count++
              left = Math.min(left, x)
              right = Math.max(right, x)
              top = Math.min(top, y)
              bottom = Math.max(bottom, y)
            }
          }
        if (count <= 20) return null
        const cx = Math.round(sumX / count),
          cy = Math.round(sumY / count)
        const center = (cy * width + cx) * 4
        const whiteCenter =
          pixels[center] > 225 &&
          pixels[center + 1] > 225 &&
          pixels[center + 2] > 225
        return {
          x: sumX / count / width,
          y: sumY / count / height,
          aspectRatio: (right - left + 1) / (bottom - top + 1),
          whiteCenter,
        }
      },
      { data: png.toString('base64'), channel },
    )
  }
  let initial, zoomed
  await check('annotation follows chart zoom', async () => {
    await page.waitForTimeout(500)
    initial = await centroid(chart, 0)
    await page.getByRole('button', { name: 'Zoom in' }).click()
    await page.waitForTimeout(500)
    zoomed = await centroid(chart, 0)
    note('annotationCentroids', { before: initial, after: zoomed })
    return initial !== null && zoomed !== null && zoomed.x > initial.x + 0.1
  })
  await check(
    'annotation has white center',
    async () => initial?.whiteCenter === true,
  )
  await check('annotation stays square when zooming', async () =>
    [initial, zoomed].every(
      (point) => point?.aspectRatio >= 0.8 && point.aspectRatio <= 1.25,
    ),
  )
  await check('reset restores annotation', async () => {
    await page.getByRole('button', { name: 'Reset range' }).click()
    await page.waitForTimeout(500)
    const restored = await centroid(chart, 0)
    return (
      Boolean(initial) &&
      restored !== null &&
      Math.abs(restored.x - initial.x) < 0.02 &&
      Math.abs(restored.y - initial.y) < 0.02
    )
  })
  await check('surface redraws centered after resize', async () => {
    await page.setViewportSize({ width: 600, height: 700 })
    await page.waitForTimeout(500)
    const point = await centroid(surfaces.nth(1), 2)
    return (
      point !== null &&
      Math.abs(point.x - 0.5) < 0.04 &&
      Math.abs(point.y - 0.5) < 0.04
    )
  })
  return failures()
}
export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await checkAntaComponent(
    page.locator('a-plot-surface').nth(0),
    'a-plot-surface',
    'Anta chart surface',
  )
  await checkAntaComponent(
    page.locator('a-plot-surface').nth(1),
    'a-plot-surface',
    'Anta drawing surface',
  )
  await requireUse('Expected Anta Plot for the chart.', () =>
    usesAntaJsx('Plot', '@antadesign/plot'),
  )
  await requireUse('Expected Anta PlotSurface for app drawing.', () =>
    usesAntaJsx('PlotSurface', '@antadesign/plot'),
  )
  await requireUse('Expected Plot custom series.', () =>
    usesAntaCall('custom', '@antadesign/plot'),
  )
  return failures()
}
