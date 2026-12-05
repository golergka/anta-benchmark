// Render the range failing fixture for the slider registration sample.

import { useState } from 'react'
export function App() {
  const [value, setValue] = useState(40)
  return (
    <main>
      <label>
        Volume
        {/* The native range can reach the out-of-range value 110. It also misses the registered Anta Slider
             requirement. */}
        <input
          type="range"
          min="0"
          max="110"
          step="10"
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
        />
      </label>
      <p>{value}</p>
    </main>
  )
}
