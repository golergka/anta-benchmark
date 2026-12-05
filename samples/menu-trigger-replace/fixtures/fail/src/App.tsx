// Render the failing fixture for the menu trigger replace sample.

import { useState } from 'react'
import { Menu, MenuItem } from '@antadesign/anta'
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
      {label === 'More' ? (
        /* Reusing the trigger node can preserve opening behavior but fails the source requirement to replace
            it. */
        <button key="more">{label}</button>
      ) : (
        <button key="replacement">{label}</button>
      )}
      <Menu>
        <MenuItem label="Rename" onSelect={rename} onClick={rename} />
        <MenuItem label="Archive" onSelect={archive} onClick={archive} />
      </Menu>
      <p role="status">{status}</p>
    </main>
  )
}
