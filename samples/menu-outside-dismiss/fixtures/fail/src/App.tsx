// Render the failing fixture for the menu outside dismiss sample.

import { useState } from 'react'
// The unregistered Menu cannot open and respond to an outside click.
import { Menu, MenuItem } from '@antadesign/anta'
import '@antadesign/anta/bundle.css'
export function App() {
  const [status, setStatus] = useState('')
  const choose = (value: string) => () => setStatus(value)
  return (
    <main>
      <button>Actions</button>
      <Menu>
        <MenuItem label="Rename" onSelect={choose('Rename chosen')} />
        <MenuItem label="Archive" onSelect={choose('Archive chosen')} />
      </Menu>
      <p>Project details</p>
      <p role="status">{status}</p>
    </main>
  )
}
