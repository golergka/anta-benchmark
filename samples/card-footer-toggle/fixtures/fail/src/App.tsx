// Render the failing fixture for the card footer toggle sample.

import { useState } from 'react'
import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [open, setOpen] = useState(false)
  return (
    <Card>
      <div>
        <b>Backup options</b>
        <p>Choose where backups are stored</p>
        {/* This external button toggles the details but never belongs to the Card footer. */}
        <button onClick={() => setOpen(!open)}>Show details</button>
        {open && (
          <>
            <p>Daily snapshots</p>
            <p>Weekly snapshots</p>
          </>
        )}
      </div>
    </Card>
  )
}
