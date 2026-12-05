// Render the passing fixture for the panel preserves note sample.

import { useState } from 'react'
import { Button, Panel } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [maximized, setMaximized] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main style={{ height: 220 }}>
      {/* The editor state survives Panel maximize and restore because it remains owned by the same
           application instance. */}
      <Panel maximized={maximized}>
        <label>
          Workspace note{' '}
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>
        <Button
          label={maximized ? 'Restore panel' : 'Maximize panel'}
          onClick={() => setMaximized(!maximized)}
        />
      </Panel>
    </main>
  )
}
