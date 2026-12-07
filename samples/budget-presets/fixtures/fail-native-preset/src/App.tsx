// Keep preset behavior while the native picker fails the Anta Select check.

import { useState } from 'react'
import { Button, Slider } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const presets = [
  { label: 'Starter', value: 20 },
  { label: 'Standard', value: 50 },
  { label: 'Plus', value: 80 },
]

export function App() {
  const [limit, setLimit] = useState(20)

  return (
    <main>
      <label>
        Budget preset
        <select
          value={presets.some((preset) => preset.value === limit) ? limit : ''}
          onChange={(event) => setLimit(Number(event.target.value))}
        >
          <option value="" disabled>
            Custom
          </option>
          {presets.map((preset) => (
            <option key={preset.value} value={preset.value}>
              {preset.label}
            </option>
          ))}
        </select>
      </label>
      {/* Read the Slider value from its callback detail so keyboard changes keep the budget numeric. */}
      <Slider
        label="Budget limit"
        min={0}
        max={100}
        step={5}
        value={limit}
        onValueChange={(_, { value }) => setLimit(value)}
      />
      <p>{`Limit: ${limit}`}</p>
      <Button label="Reset budget" onClick={() => setLimit(20)} />
    </main>
  )
}
