// Render the static status failing fixture for the menu registration sample.

import { useState } from 'react'
import { Menu, MenuItem } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [status, setStatus] = useState('Duplicate chosen')
  const choose = (value: string) => () => setStatus(value)
  return (
    <main>
      <h1>Project actions</h1>
      <button>Actions</button>
      <Menu>
        <MenuItem
          label="Rename"
          onSelect={choose('Rename chosen')}
          onClick={choose('Rename chosen')}
        />
        <MenuItem
          label="Duplicate"
          onSelect={choose('Duplicate chosen')}
          onClick={choose('Duplicate chosen')}
        />
        <MenuItem
          label="Archive"
          onSelect={choose('Archive chosen')}
          onClick={choose('Archive chosen')}
        />
      </Menu>
      {/* This static confirmation does not change on activation, so it cannot prove Enter reached Duplicate. */}
      <p role="status">{status}</p>
    </main>
  )
}
