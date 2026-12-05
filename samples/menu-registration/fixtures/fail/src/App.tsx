// Render the failing fixture for the menu registration sample.

import { useState } from 'react'
// The bare entry leaves Menu and MenuItem unregistered, so keyboard focus and activation fail.
import { Menu, MenuItem } from '@antadesign/anta'
import '@antadesign/anta/bundle.css'
export function App() {
  const [status, setStatus] = useState('')
  return (
    <main>
      <h1>Project actions</h1>
      <button>Actions</button>
      <Menu>
        <MenuItem label="Rename" onSelect={() => setStatus('Rename chosen')} />
        <MenuItem
          label="Duplicate"
          onSelect={() => setStatus('Duplicate chosen')}
        />
        <MenuItem
          label="Archive"
          onSelect={() => setStatus('Archive chosen')}
        />
      </Menu>
      <p role="status">{status}</p>
    </main>
  )
}
