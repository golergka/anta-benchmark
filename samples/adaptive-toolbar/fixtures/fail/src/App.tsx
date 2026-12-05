// Render the failing fixture for the adaptive toolbar sample.

import { useState } from 'react'
export function App() {
  const [status, setStatus] = useState('')
  return (
    <div style={{ display: 'flex', width: 520 }}>
      <button>Filter</button>
      {/* The empty spacer only creates a gap. The fixed-width native toolbar also overflows the narrow
           viewport. */}
      <span style={{ flex: 1 }}></span>
      <button onClick={() => setStatus('Updated just now')}>Refresh</button>
      <button onClick={() => setStatus('Export started')}>Export</button>
      <p>{status}</p>
    </div>
  )
}
