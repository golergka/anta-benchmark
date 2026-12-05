// Render the native failing fixture for the shipping disclosure action sample.

import { useState } from 'react'

export function App() {
  const [expanded, setExpanded] = useState(true)
  const [prepared, setPrepared] = useState(false)

  return (
    <main>
      <h1>Order 581</h1>
      <header>
        {/* Native controls preserve disclosure and label preparation independently without using Anta
             Expander. */}
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          Shipping details
        </button>
        <button type="button" onClick={() => setPrepared(true)}>
          Prepare label
        </button>
      </header>
      {expanded && <p>Ground shipping</p>}
      {prepared && <p role="status">Label ready for order 581</p>}
    </main>
  )
}
