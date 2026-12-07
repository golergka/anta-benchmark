// Render removable filters with separate Anta Tag labels and values.

import { useState } from 'react'
import { Button, Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [owner, setOwner] = useState(true)
  const [status, setStatus] = useState(true)
  return (
    <main>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {/* Each Tag renders separate key and value elements beside its own remove button. */}
        {owner && (
          <Tag label="Owner:" value="Maya">
            <Button
              native
              icon="x"
              size="small"
              priority="quaternary"
              paddingless
              onClick={() => setOwner(false)}
              aria-label="Remove Owner: Maya filter"
            />
          </Tag>
        )}
        {status && (
          <Tag label="Status:" value="Failed">
            <Button
              native
              icon="x"
              size="small"
              priority="quaternary"
              paddingless
              onClick={() => setStatus(false)}
              aria-label="Remove Status: Failed filter"
            />
          </Tag>
        )}
      </div>
      {!status && <p>All statuses</p>}
      <p>{status ? 3 : 5} matching tasks</p>
    </main>
  )
}
