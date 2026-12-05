// Render the passing fixture for the budget slider sample.

import { useState } from 'react'
import { Button, Slider } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [limit, setLimit] = useState(20)
  return (
    <main style={{ maxWidth: 440, margin: '24px auto', paddingInline: 16 }}>
      {/* The numeric value comes from Slider's callback detail, so both arrow steps update the summary. */}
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
