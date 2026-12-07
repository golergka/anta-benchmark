// Render selectable service measurements with a zoomable mixed-series chart.

import { useState } from 'react'
import { Card, Select } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import { Plot, line, area, scatter, rule } from '@antadesign/plot'
import '@antadesign/plot/elements/a-plot-surface'
import '@antadesign/anta/elements/a-tooltip'
import '@antadesign/plot/plot.css'

export function App() {
  const [service, setService] = useState('api')
  const [zoom, setZoom] = useState(false)
  const data = Array.from({ length: 10 }, (_, x) => ({
    x,
    y: service === 'api' ? 20 + x * 3 : 75 - x * 4,
    y2: 0,
  }))
  return (
    <main>
      <Card header="Service trends">
        <Select
          label="Service"
          value={service}
          onValueChange={setService}
          options={[
            { value: 'api', label: 'API' },
            { value: 'worker', label: 'Worker' },
          ]}
        />
        <button onClick={() => setZoom(true)}>Zoom in</button>
        <button onClick={() => setZoom(false)}>Reset range</button>
        {/* Replacing the plot arguments updates both the selected data and visible range. */}
        <Plot
          plotArgs={{
            height: 300,
            axis: { x: { min: 0, max: zoom ? 4 : 9 }, y: { min: 0, max: 100 } },
            series: [
              area({ data, color: '#bce' }),
              line({ data, color: '#246' }),
              scatter({ data, color: '#246', size: 5 }),
              rule({ y: 60, color: '#d44' }),
            ],
          }}
        />
      </Card>
    </main>
  )
}
