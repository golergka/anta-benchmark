// Render the unrelated control failing fixture for the onboarding kiosk sample.

import '@antadesign/anta/tokens.css'
import '@antadesign/anta/elements/a-button'
import { Button } from '@antadesign/anta'
import { useState } from 'react'

export function App() {
  const [pendingOnly, setPendingOnly] = useState(false)
  return (
    <main>
      <h1>Warehouse orders</h1>
      {/* The actual Pending filter is native. The separate Anta clearing control cannot satisfy this
           migration. */}
      <button onClick={() => setPendingOnly(true)}>Pending only</button>
      <Button label="Clear filter" onClick={() => setPendingOnly(false)} />
      <ul>
        <li>Order 101 · Pending</li>
        {!pendingOnly && <li>Order 102 · Shipped</li>}
      </ul>
    </main>
  )
}
