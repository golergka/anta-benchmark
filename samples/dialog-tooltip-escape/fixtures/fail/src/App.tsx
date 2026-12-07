// Reproduce an unregistered Dialog and Tooltip with a visible Settings interaction.

import { createElement, useState } from 'react'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>Open settings</button>
      {open &&
        createElement(
          'a-dialog',
          { role: 'dialog', style: { display: 'block' } },
          <h2>Settings</h2>,
          <button aria-label="Help">
            Help
            {/* The unresolved Tooltip stays hidden and cannot handle Escape. */}
            {createElement('a-tooltip', null, 'More information')}
          </button>,
          createElement('a-button', { hidden: true }, 'Close'),
        )}
    </main>
  )
}
