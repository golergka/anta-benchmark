// Render removable filters with separate Anta Tag labels and values.

import { useState } from 'react'
import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [owner, setOwner] = useState(true)
  const [status, setStatus] = useState(true)
  return (
    <main>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {/* Anta renders each key-value pair as adjacent children and owns its keyboard action. */}
        {owner && (
          <Tag label="Owner" value="Maya" onRemove={() => setOwner(false)} />
        )}
        {status && (
          <Tag
            label="Status"
            value="Failed"
            onRemove={() => setStatus(false)}
          />
        )}
      </div>
      {!status && <p>All statuses</p>}
      <p>{status ? 3 : 5} matching tasks</p>
    </main>
  )
}
