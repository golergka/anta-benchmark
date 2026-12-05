// Render the reused trigger failing fixture for the menu trigger replace sample.

import { useState } from 'react'
import { Menu, MenuItem } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [label, setLabel] = useState('More')
  const [status, setStatus] = useState('')
  const rename = () => {
    setLabel('Rename options')
    setStatus('Renamed')
  }
  const archive = () => setStatus('Archived')
  return (
    <main>
      {/* Changing the label on one node preserves the interaction but does not replace the original trigger. */}
      <button>{label}</button>
      <Menu>
        <MenuItem label="Rename" onSelect={rename} onClick={rename} />
        <MenuItem label="Archive" onSelect={archive} onClick={archive} />
      </Menu>
      <p role="status">{status}</p>
    </main>
  )
}
