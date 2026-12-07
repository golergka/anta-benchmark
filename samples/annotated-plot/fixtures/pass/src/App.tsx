// Draw an annotation in chart coordinates and redraw a separate surface on resize.

import { useState } from 'react'
import { Plot, PlotSurface, custom, line } from '@antadesign/plot'
import '@antadesign/plot/elements/a-plot-surface'
import '@antadesign/anta/elements/a-tooltip'
import '@antadesign/anta/bundle.css'
import '@antadesign/plot/plot.css'

export function App() {
  const [zoom, setZoom] = useState(false)
  return (
    <main>
      <h1>Measurements</h1>
      <button onClick={() => setZoom(true)}>Zoom in</button>
      <button onClick={() => setZoom(false)}>Reset range</button>
      <Plot
        plotArgs={{
          height: 250,
          axis: { x: { min: 0, max: zoom ? 5 : 10 }, y: { min: 0, max: 10 } },
          series: [
            line({
              data: [
                { x: 0, y: 1 },
                { x: 10, y: 9 },
              ],
            }),
            custom({
              data: [{ x: 3, y: 5 }],
              x: 'x',
              y: 'y',
              renderer: (_, { ctx, x_scale, y_scale }) => {
                ctx.fillStyle = '#ff0000'
                ctx.fillRect(
                  Number(x_scale(3)) - 5,
                  Number(y_scale(5)) - 5,
                  10,
                  10,
                )
                ctx.fillStyle = '#ffffff'
                ctx.fillRect(
                  Number(x_scale(3)) - 2,
                  Number(y_scale(5)) - 2,
                  4,
                  4,
                )
              },
            }),
          ],
        }}
      />
      {/* The surface owns its canvas; prepare and redraw when its measurements change. */}
      <PlotSurface
        style={{ width: '100%', height: 100 }}
        onMeasureChange={(event) => {
          const surface = event.currentTarget
          const { width, height } = surface.measurement
          if (!width || !height) return
          const ctx = surface.prepareCanvas(width, height, devicePixelRatio)
          ctx.fillStyle = '#0000ff'
          ctx.fillRect(width / 2 - 5, height / 2 - 5, 10, 10)
        }}
      />
    </main>
  )
}
