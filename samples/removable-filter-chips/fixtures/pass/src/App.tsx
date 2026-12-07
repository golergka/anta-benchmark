// Render the passing fixture for the removable filter chips sample.

import { useState } from 'react'
import { Tag, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [owner, setOwner] = useState(true)
  const [status, setStatus] = useState(true)
  return (
    <main>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {owner && (
          <Tag>
            <span>Owner: Maya</span>
            <Button
              label="Remove Owner: Maya filter"
              onClick={() => setOwner(false)}
            />
          </Tag>
        )}
        {status && (
          <span style={{ display: 'flex', alignItems: 'center' }}>
            {/* The label and the removal action share a chip wrapper. */}
            <span>
              <Tag label="Status: Failed" />
            </span>
            <span>
              <Button
                label="Remove Status: Failed filter"
                onClick={() => setStatus(false)}
              />
            </span>
          </span>
        )}
      </div>
      {!status && <p>All statuses</p>}
      {/* The count reflects the active filters after Status disappears and Owner remains. */}
      <p>{status ? 3 : 5} matching tasks</p>
    </main>
  )
}
