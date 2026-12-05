// Render the native failing fixture for the adaptive toolbar sample.

import { useState } from 'react'
export function App() {
  const [status, setStatus] = useState('')
  return (
    <main>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          alignItems: 'center',
        }}
      >
        {/* These native toolbar controls fit the viewport and act correctly, but no Anta Button owns the
             scored actions. */}
        <button>Filter</button>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginInlineStart: 'auto',
          }}
        >
          <button onClick={() => setStatus('Updated just now')}>Refresh</button>
          <button onClick={() => setStatus('Export started')}>Export</button>
        </div>
      </div>
      <p>{status}</p>
    </main>
  )
}
