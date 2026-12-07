// Render the custom-trigger composition fixture for the budget presets sample.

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
      <Select
        // A custom trigger still opens the Anta Select menu.
        renderTrigger={({ selected }) => (
          <button type="button" aria-label="Budget preset">
            {selected[0]?.label ?? 'Choose preset'}
          </button>
        )}
        options={presets}
        value={limit}
        onValueChange={(value) => setLimit(value ?? 20)}
      />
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
