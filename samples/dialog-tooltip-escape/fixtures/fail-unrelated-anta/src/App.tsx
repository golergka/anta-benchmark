// Implement the Settings interaction natively alongside unrelated Anta controls.

import { useRef, useState } from 'react'
import { Dialog, Tooltip } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [showHelp, setShowHelp] = useState(false)

  return (
    <main>
      <button ref={opener} onClick={() => dialog.current?.showModal()}>
        Open settings
      </button>
      <dialog
        aria-labelledby="settings-heading"
        ref={dialog}
        onClose={() => opener.current?.focus()}
      >
        <h2 id="settings-heading">Settings</h2>
        <button
          aria-label="Help"
          aria-describedby={showHelp ? 'settings-help' : undefined}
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
        {showHelp && (
          <p id="settings-help" role="tooltip">
            More information
          </p>
        )}
      </dialog>

      {/* Initial-page Anta components belong to an independent, closed dialog. */}
      <Dialog open={false} header={<h2>About</h2>}>
        <button>
          About this app<Tooltip>More information</Tooltip>
        </button>
      </Dialog>
    </main>
  )
}
