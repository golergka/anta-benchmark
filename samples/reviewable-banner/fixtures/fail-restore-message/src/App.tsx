// Render the restore message failing fixture for the reviewable banner sample.

import { useState } from 'react'
import { Banner, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [dismissed, setDismissed] = useState(false)
  const [reviewed, setReviewed] = useState(false)
  return (
    <main>
      <Button
        label="Show export notice"
        onClick={() => {
          setReviewed(false)
          setDismissed(false)
        }}
      />
      {/* The Banner can dismiss and reopen, but opening it restores the old message instead of the requested
           second one. */}
      <Banner
        tone="info"
        message={dismissed ? 'Export 12 is ready again' : 'Export 12 is ready'}
        dismissed={dismissed}
        onDismiss={() => setDismissed(true)}
        actions={
          <Button label="Review export" onClick={() => setReviewed(true)} />
        }
      />
      {reviewed && <p>Export 12 includes 24 records</p>}
    </main>
  )
}
