// Render the status failing fixture for the onboarding kiosk sample.

import '@antadesign/anta/tokens.css'
import '@antadesign/anta/elements/a-button'
import { Button } from '@antadesign/anta'
import { useState } from 'react'

export function App() {
  const [pendingOnly, setPendingOnly] = useState(false)
  return (
    <main>
      <h1>Warehouse orders</h1>
      <Button label="Pending only" onClick={() => setPendingOnly(true)} />
      <Button label="Clear filter" onClick={() => setPendingOnly(false)} />
      <ul>
        {/* The filter changes the list, but this fixture swaps the assigned status labels for the two
             orders. */}
        <li>Order 101 · Shipped</li>
        {!pendingOnly && <li>Order 102 · Pending</li>}
      </ul>
    </main>
  )
}
