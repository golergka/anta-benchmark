// Render the native-preset composition fixture for the budget presets sample.

import { useState } from 'react'
import { Button, Select, Slider } from '@antadesign/anta/bundle'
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
      {/* The real budget picker is native. The other Anta Select belongs to a separate setting. */}
      <select
        aria-label="Budget preset"
        value={limit}
        onChange={(event) => setLimit(Number(event.target.value))}
      >
        {presets.map(({ label, value }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
        {!presets.some(({ value }) => value === limit) && (
          <option value={limit}>Custom</option>
        )}
      </select>
      <Select label="Other preset" options={presets} defaultValue={20} />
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
