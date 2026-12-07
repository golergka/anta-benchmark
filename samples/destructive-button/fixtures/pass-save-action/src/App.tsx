// Exercise the prompt variant for the destructive button sample.

import { useState } from 'react'
import { Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [confirming, setConfirming] = useState(false)
  const [saved, setSaved] = useState(false)
  return (
    <main>
      <Button onClick={() => setSaved(true)}>Save changes</Button>
      {saved && <output>Changes saved</output>}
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
