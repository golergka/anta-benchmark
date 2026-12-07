// Show the real Anta components with a Help handler that closes Settings too early.

import { useState } from 'react'
import { Dialog, Tooltip } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>Open settings</button>
      <Dialog open={open} onStateChange={(_, { next }) => setOpen(next)}>
        <h2>Settings</h2>
        <button
          aria-label="Help"
          onKeyDown={(event) => {
            // This custom handler closes the dialog on the first Escape.
            if (event.key === 'Escape') setOpen(false)
          }}
        >
          Help
          <Tooltip delay={0}>More information</Tooltip>
        </button>
      </Dialog>
    </main>
  )
}
