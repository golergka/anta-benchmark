// Render the failing fixture for the onboarding upload sample.

import { useState } from 'react'

export function App() {
  const [done, setDone] = useState(false)
  return (
    <main>
      <h1>Upload status</h1>
      <p>report.csv</p>
      <progress
        aria-label="Upload progress"
        value={done ? 100 : 50}
        max={100}
      />
      <p role="status">{done ? 'Upload complete' : 'Upload failed'}</p>
      {!done && (
        /* The native Retry action preserves the retry paths without migrating the control to Anta. */ <button
          onClick={() => setDone(true)}
        >
          Retry
        </button>
      )}
    </main>
  )
}
