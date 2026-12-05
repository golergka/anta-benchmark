// Render the failing fixture for the slider registration sample.

import { useState } from 'react'
// The wrapper remains unregistered, so the default readout appears without a working keyboard Slider.
import { Slider } from '@antadesign/anta'
import '@antadesign/anta/bundle.css'
export function App() {
  const [value, setValue] = useState(40)
  return (
    <main>
      <Slider
        label="Volume"
        min={0}
        max={100}
        step={10}
        value={value}
        onValueChange={(_, attrs) => setValue(attrs.value)}
      />
      <p role="status">Volume: {value}</p>
    </main>
  )
}
