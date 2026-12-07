// Reproduce a menu that fails to load because its stylesheet path is private.

import { useState } from 'react'
import { Menu, MenuItem } from '@antadesign/anta/bundle'
// The dist directory is an internal output path, so this stylesheet specifier cannot resolve.
import '@antadesign/anta/dist/elements/a-menu.css'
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
