// Render the full fixture for the onboarding kiosk sample.

import '@antadesign/anta/bundle.css'
// The full bundle makes the Anta filter work but exceeds the transfer limit and fails the granular-route
// check.
import { Button } from '@antadesign/anta/bundle'
import { useState } from 'react'

export function App() {
  const [pendingOnly, setPendingOnly] = useState(false)
  return (
    <main>
      <h1>Warehouse orders</h1>
      <Button label="Pending only" onClick={() => setPendingOnly(true)} />
      <Button label="Clear filter" onClick={() => setPendingOnly(false)} />
      <ul>
        <li>Order 101 · Pending</li>
        {!pendingOnly && <li>Order 102 · Shipped</li>}
      </ul>
    </main>
  )
}
