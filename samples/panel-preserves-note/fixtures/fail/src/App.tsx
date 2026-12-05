// Render the failing fixture for the panel preserves note sample.

import { useState } from 'react'
import { Button, Panel } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [maximized, setMaximized] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main style={{ height: 220 }}>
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
          onClick={() => {
            // Resizing the Panel clears the note even though the expanded layout itself works.
            setNote('')
            setMaximized(!maximized)
          }}
        />
      </Panel>
    </main>
  )
}
