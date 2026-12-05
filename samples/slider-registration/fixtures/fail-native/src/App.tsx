// Render the native failing fixture for the slider registration sample.

import { useState } from 'react'
export function App() {
  const [value, setValue] = useState(40)
  return (
    <main>
      {/* The native range handles the keyboard limits without using a registered Anta Slider. */}
      <input
        type="range"
        aria-label="Volume"
        min={0}
        max={100}
        step={10}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <p>Volume: {value}</p>
    </main>
  )
}
