// Render the passing fixture for the menu outside dismiss sample.

import { useState } from 'react'
import { Menu, MenuItem } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [status, setStatus] = useState('')
  const choose = (value: string) => () => setStatus(value)
  return (
    <main>
      <button>Actions</button>
      {/* Menu handles the outside click even though the clicked Project details text is noninteractive. */}
      <Menu>
        <MenuItem label="Rename" onSelect={choose('Rename chosen')} />
        <MenuItem label="Archive" onSelect={choose('Archive chosen')} />
      </Menu>
      <p>Project details</p>
      <p role="status">{status}</p>
    </main>
  )
}
