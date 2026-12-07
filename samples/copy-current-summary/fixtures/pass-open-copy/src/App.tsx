// Use independently chosen summary text for the open-ended copy prompt.

import { useState } from 'react'
import { ButtonCopy, Button, Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [updated, setUpdated] = useState(false)
  return (
    <Card>
      <div>
        <Button label="Refresh result" onClick={() => setUpdated(true)} />
      </div>
      <div id="summary-content" data-copy-source>
        <h2>
          <strong>{updated ? 'Index complete' : 'Request received'}</strong>
        </h2>
        <p>{updated ? 'Verified' : 'Awaiting work'}</p>
        <p>
          <em>{updated ? 'All pages indexed' : 'Queue pending'}</em> reports.
        </p>
        {/* The copy control resolves the live report content after refresh and preserves its formatting. */}
        <ButtonCopy copyNode label="Copy summary" />
      </div>
    </Card>
  )
}
