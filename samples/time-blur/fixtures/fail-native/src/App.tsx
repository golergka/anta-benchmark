// Render the native failing fixture for the time blur sample.

import { useState } from 'react'
export function App() {
  const [v, setV] = useState('09:30'),
    [e, setE] = useState('Enter a complete time')
  return (
    <main>
      <h1>Reminder time</h1>
      {/* A native field handles incomplete input and correction, but does not use an accepted Anta time
           input. */}
      <input
        aria-label="Reminder time"
        type="time"
        value={v}
        onInput={(x) => {
          setV(x.target.value)
          setE(x.target.value ? '' : 'Enter a complete time')
        }}
        onChange={(x) => setV(x.target.value)}
        onBlur={() => setE(v ? '' : 'Enter a complete time')}
      />
      {e && <p role="alert">{e}</p>}
      <p>Time: {v}</p>
    </main>
  )
}
