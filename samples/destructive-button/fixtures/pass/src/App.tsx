// Render the passing fixture for the destructive button sample.

import { useState } from 'react'
import { Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [confirming, setConfirming] = useState(false)
  return (
    <main>
      {/* The critical tone marks the Anta Button as a destructive action. */}
      <Button
        label="Remove access"
        tone="critical"
        onClick={() => setConfirming(true)}
      />
      {confirming && <p>Confirm removal</p>}
    </main>
  )
}
