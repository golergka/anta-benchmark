// Render the unrelated control failing fixture for the onboarding upload sample.

import '@antadesign/anta/bundle.css'
import { Button } from '@antadesign/anta/bundle'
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
        /* The actual Retry button remains native. An unrelated Anta button does not satisfy the migration. */ <button
          onClick={() => setDone(true)}
        >
          Retry
        </button>
      )}
      <Button label="Details" />
    </main>
  )
}
