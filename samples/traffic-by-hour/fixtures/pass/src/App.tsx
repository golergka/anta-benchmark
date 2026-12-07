// Render hourly traffic in bar and heatmap views with hover details.

import { useState } from 'react'
import { Tabs, TabPanel } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import { Plot, bar, rect } from '@antadesign/plot'
import '@antadesign/plot/elements/a-plot-surface'
import '@antadesign/anta/elements/a-tooltip'
import '@antadesign/plot/plot.css'

const bars = Array.from({ length: 6 }, (_, x) => ({
  x: String(x),
  y: 20 + x * 10,
}))
const cells = bars.map(({ x, y }) => ({
  x: Number(x),
  x2: Number(x) + 0.9,
  y: 0,
  y2: 1,
  count: y,
}))
export function App() {
  const [view, setView] = useState('bars')
  return (
    <main>
      <h1>Traffic by hour</h1>
      <Tabs
        label="Traffic views"
        value={view}
        options={[
          { value: 'bars', label: 'Bars' },
          { value: 'heatmap', label: 'Heatmap' },
        ]}
        onStateChange={(_event, { next }) => {
          if (next) setView(next)
        }}
      >
        <TabPanel value="bars">
          <Plot
            plotArgs={{
              height: 300,
              series: [
                bar({
                  data: bars,
                  color: '#286',
                  tooltip: ({ row }) => `Hour ${row.x}: ${row.y} requests`,
                }),
              ],
              axis: {
                x: { categories: bars.map((row) => row.x) },
                y: { min: 0, max: 100 },
              },
            }}
          />
        </TabPanel>
        <TabPanel value="heatmap">
          <Plot
            plotArgs={{
              height: 300,
              series: [
                rect({
                  data: cells,
                  color: '#d85',
                  tooltip: ({ row }) => `Hour ${row.x}: ${row.count} requests`,
                }),
              ],
              axis: { x: { min: 0, max: 6 }, y: { min: 0, max: 1 } },
            }}
          />
        </TabPanel>
      </Tabs>
    </main>
  )
}
