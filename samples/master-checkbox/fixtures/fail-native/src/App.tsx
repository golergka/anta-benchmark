// Render the native failing fixture for the master checkbox sample.

import { useState } from 'react'
export function App() {
  const [a, setA] = useState(true),
    [s, setS] = useState(false),
    all = a && s
  return (
    <main>
      <h1>Notification channels</h1>
      {/* Native checkboxes implement mixed state and toggle only enabled rows, but do not use Anta Checkbox. */}
      <input
        aria-label="Select all enabled"
        type="checkbox"
        ref={(e) => {
          if (e) e.indeterminate = a !== s
        }}
        checked={all}
        onChange={(e) => {
          setA(e.target.checked)
          setS(e.target.checked)
        }}
      />
      <label>Select all enabled</label>
      <label>
        <input
          aria-label="Email"
          type="checkbox"
          checked={a}
          onChange={(e) => setA(e.target.checked)}
        />
        Email
      </label>
      <label>
        <input
          aria-label="SMS"
          type="checkbox"
          checked={s}
          onChange={(e) => setS(e.target.checked)}
        />
        SMS
      </label>
      <label>
        <input aria-label="Pager" type="checkbox" disabled checked />
        Pager
      </label>
    </main>
  )
}
