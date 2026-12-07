// Show Settings Help with an Anta Tooltip that mounts on focus.

import { useState } from 'react'
import { Dialog, Tooltip } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>Open settings</button>
      <Dialog
        open={open}
        header={<h2>Settings</h2>}
        onStateChange={(_, { next }) => setOpen(next)}
      >
        <span style={{ display: 'inline-block' }}>
          <button
            aria-label="Help"
            onFocus={() => setShowHelp(true)}
            onBlur={() => setShowHelp(false)}
            onKeyDown={(event) => {
              if (event.key !== 'Escape' || !showHelp) return
              event.preventDefault()
              setShowHelp(false)
            }}
          >
            Help
          </button>
          {/* The Tooltip mounts on focus in a wrapper dedicated to the Help button. */}
          {showHelp && <Tooltip delay={0}>More information</Tooltip>}
        </span>
      </Dialog>
    </main>
  )
}
