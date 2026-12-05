// Render the interactive details failing fixture for the menu outside dismiss sample.

import { useState } from 'react'
import { Menu, MenuItem } from '@antadesign/anta/bundle'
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
      {/* A click dismisses the menu here, but the prompt requires Project details to remain noninteractive
           text. */}
      <button type="button">Project details</button>
      <p role="status">{status}</p>
    </main>
  )
}
