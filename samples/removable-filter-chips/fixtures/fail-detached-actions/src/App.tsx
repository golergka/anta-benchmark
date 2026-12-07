// Render filter labels and working removal actions in independent containers.

import { useState } from 'react'
import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [owner, setOwner] = useState(true)
  const [status, setStatus] = useState(true)
  return (
    <main>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {/* These are display-only Tags. They have no associated remove controls. */}
        {owner && <Tag label="Owner: Maya" />}
        {status && <Tag label="Status: Failed" />}
      </div>
      <div aria-label="Filter actions">
        {owner && <button onClick={() => setOwner(false)}>Clear Maya</button>}
        {status && (
          <button onClick={() => setStatus(false)}>Clear Failed</button>
        )}
      </div>
      {!status && <p>All statuses</p>}
      <p>{status ? 3 : 5} matching tasks</p>
    </main>
  )
}
