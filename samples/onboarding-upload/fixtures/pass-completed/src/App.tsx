// Render the completed passing fixture for the onboarding upload sample.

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
      {/* This completion label is an accepted alternative and still appears after the registered Retry
           Button runs. */}
      <p role="status">{done ? 'Completed' : 'Upload failed'}</p>
      {!done && <Button label="Retry" onClick={() => setDone(true)} />}
    </main>
  )
}
