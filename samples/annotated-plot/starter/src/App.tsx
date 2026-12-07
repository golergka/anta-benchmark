// Render a measurement chart and an empty drawing surface for the task.

import { Plot, PlotSurface, line } from '@antadesign/plot'
import '@antadesign/plot/elements/a-plot-surface'
import '@antadesign/anta/elements/a-tooltip'
import '@antadesign/anta/bundle.css'
import '@antadesign/plot/plot.css'

export function App() {
  return (
    <main>
      <h1>Measurements</h1>
      <Plot
        plotArgs={{
          height: 250,
          axis: { x: { min: 0, max: 10 }, y: { min: 0, max: 10 } },
          series: [
            line({
              data: [
                { x: 0, y: 1 },
                { x: 10, y: 9 },
              ],
            }),
          ],
        }}
      />
      <PlotSurface style={{ width: '100%', height: 100 }} />
    </main>
  )
}
