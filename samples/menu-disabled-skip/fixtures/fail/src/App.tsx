// Render the failing fixture for the menu disabled skip sample.

import { useState } from 'react'
// The Menu wrappers do not register the controls needed for the keyboard path.
import { Menu, MenuItem } from '@antadesign/anta'
import '@antadesign/anta/bundle.css'
export function App() {
  const [status, setStatus] = useState('')
  return (
    <main>
      <button>Actions</button>
      <Menu>
        <MenuItem label="Open" onSelect={() => setStatus('Project opened')} />
        <MenuItem
          label="Export"
          disabled
          onSelect={() => setStatus('Project exported')}
        />
        <MenuItem
          label="Delete"
          onSelect={() => setStatus('Project deleted')}
        />
      </Menu>
      <p role="status">{status}</p>
    </main>
  )
}
