// Render the native failing fixture for the focus tooltip sample.

import { useState } from 'react'
export function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button
        aria-label="Copy link"
        onFocus={() => setOpen(true)}
        onMouseEnter={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >
        ⧉
      </button>
      {open && (
        /* The native tooltip opens and closes correctly, but it does not use Anta Tooltip. */ <span role="tooltip">
          Copies the share link
        </span>
      )}
    </main>
  )
}
