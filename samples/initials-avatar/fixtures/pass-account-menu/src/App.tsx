// Exercise the prompt variant for the initials avatar sample.

import { useState } from 'react'
import { Avatar } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
        onClick={() => setOpen(!open)}
      >
        <Avatar
          name="Jamie Doe"
          size="small"
          round
          generator={{
            headRadiusTop: { mode: 'off' },
            headRadiusBottom: { mode: 'off' },
            bodyBorderRadius: { mode: 'off' },
          }}
        />
        <span>Jamie Doe</span>
      </button>
      {open && (
        <nav>
          <button>Account settings</button>
          <button>Sign out</button>
        </nav>
      )}
    </main>
  )
}
