// Render the failing fixture for the committed dismiss sample.

import { useState } from 'react'
import { Banner } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [pending, setPending] = useState(false)
  const [saved, setSaved] = useState(false)
  return (
    <main>
      {/* This callback removes the Banner immediately, before Save has applied the pending request. */}
      <Banner
        message="Draft saved locally"
        dismissed={saved}
        onDismiss={() => setSaved(true)}
      />
      <label>
        Workspace name
        <input aria-label="Workspace name" />
      </label>
      <button onClick={() => setSaved(pending)}>Save preferences</button>
    </main>
  )
}
