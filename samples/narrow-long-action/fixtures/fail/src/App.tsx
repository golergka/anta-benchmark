// Render the failing fixture for the narrow long action sample.

import { useState } from 'react'
export function App() {
  const [done, setDone] = useState(false)
  return (
    <main style={{ width: 304 }}>
      <div>
        {/* The native button fits and works, but it does not belong to an Anta Banner. */}
        <button
          style={{ whiteSpace: 'normal', maxWidth: '100%' }}
          onClick={() => setDone(true)}
        >
          Review and export the quarterly compliance report
        </button>
      </div>
      {done && <p>Export started</p>}
    </main>
  )
}
