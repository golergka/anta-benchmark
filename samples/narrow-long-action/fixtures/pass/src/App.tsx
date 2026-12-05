// Render the passing fixture for the narrow long action sample.

import { useState } from 'react'
import { Button, Banner } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [done, setDone] = useState(false)
  return (
    <main style={{ width: 320 }}>
      {/* An Anta Banner owns the visible warning and its full action remains operable at narrow width. */}
      <Banner tone="warning" message="A compliance export is ready.">
        <Button
          label="Review and export the quarterly compliance report"
          onClick={() => setDone(true)}
        />
      </Banner>
      {done && <p>Export started</p>}
    </main>
  )
}
