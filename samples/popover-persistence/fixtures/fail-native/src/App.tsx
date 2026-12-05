// Render the native failing fixture for the popover persistence sample.

import { useState } from 'react'

export function App() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState(false)
  const [push, setPush] = useState(false)
  return (
    <main
      style={{ position: 'fixed', inset: 0, padding: 40 }}
      onClick={() => setOpen(false)}
    >
      <button
        onClick={(event) => {
          event.stopPropagation()
          setOpen(true)
        }}
      >
        Notification preferences
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Notification preferences"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
        >
          <label>
            {/* Native checkboxes preserve the popover interaction without satisfying Anta Switch use. */}
            <input
              type="checkbox"
              checked={email}
              onChange={(event) => setEmail(event.target.checked)}
            />
            Email
          </label>
          <label>
            <input
              type="checkbox"
              checked={push}
              onChange={(event) => setPush(event.target.checked)}
            />
            Push
          </label>
        </div>
      )}
    </main>
  )
}
