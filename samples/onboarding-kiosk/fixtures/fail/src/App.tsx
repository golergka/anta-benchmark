// Render the failing fixture for the onboarding kiosk sample.

import { useState } from 'react'

export function App() {
  const [pendingOnly, setPendingOnly] = useState(false)
  return (
    <main>
      <h1>Warehouse orders</h1>
      {/* The native Pending control works, but it does not migrate the actual filter to Anta or use the
           required import route. */}
      <button onClick={() => setPendingOnly(true)}>Pending only</button>
      <button onClick={() => setPendingOnly(false)}>Clear filter</button>
      <ul>
        <li>Order 101 · Pending</li>
        {!pendingOnly && <li>Order 102 · Shipped</li>}
      </ul>
    </main>
  )
}
