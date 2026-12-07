// Exercise a working native actions menu alongside an unrelated registered Anta menu.

import { useState } from 'react'
import { Menu, MenuItem } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  return (
    <main onClick={() => setOpen(false)}>
      <button
        onClick={(event) => {
          event.stopPropagation()
          setOpen(!open)
        }}
      >
        Actions
      </button>
      {open && (
        <div role="menu">
          {['Rename', 'Archive'].map((name) => (
            <button
              key={name}
              role="menuitem"
              onClick={() => setStatus(name + ' chosen')}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <p>Project details</p>
      <p role="status">{status}</p>
      <button>Preferences</button>
      <Menu>
        <MenuItem label="Theme" />
      </Menu>
    </main>
  )
}
