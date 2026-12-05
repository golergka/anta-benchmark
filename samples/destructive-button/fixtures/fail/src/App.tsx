// Render the failing fixture for the destructive button sample.

import { useState } from 'react'
import { Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [confirming, setConfirming] = useState(false)
  return (
    <main>
      {/* Danger is not an Anta tone. The confirmation still opens, but the action fails Anta's tone check. */}
      <Button
        label="Remove access"
        tone="danger"
        onClick={() => setConfirming(true)}
      />
      {confirming && <p>Confirm removal</p>}
    </main>
  )
}
