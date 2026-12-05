// Render the failing fixture for the dialog tooltip escape sample.

import { useEffect, useRef, useState } from 'react'
// The bare entry does not register the Dialog or Tooltip, so the nested Escape interaction cannot start.
import { Dialog, Tooltip } from '@antadesign/anta'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)
  const [tipDismissed, setTipDismissed] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) trigger.current?.focus()
  }, [open])
  return (
    <main>
      <button
        ref={trigger}
        onClick={() => {
          setTipDismissed(false)
          setOpen(true)
        }}
      >
        Open settings
      </button>
      <Dialog
        open={open}
        onStateChange={(_, detail) => !detail.next && setOpen(false)}
      >
        <h2>Settings</h2>
        <button
          aria-label="Help"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && !tipDismissed) {
              event.preventDefault()
              event.stopPropagation()
              setTipDismissed(true)
            }
          }}
        >
          ⓘ{!tipDismissed && <Tooltip delay={50}>More information</Tooltip>}
        </button>
      </Dialog>
    </main>
  )
}
