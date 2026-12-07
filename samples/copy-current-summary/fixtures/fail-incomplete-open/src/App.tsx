// Copy a real heading and two unrelated lines while omitting the status and explanation.

import { useState } from 'react'
import { Button, ButtonCopy, Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [updated, setUpdated] = useState(false)
  return (
    <main>
      <Card>
        <article>
          <h2>{updated ? 'Library checked' : 'Scan queued'}</h2>
          <p>{updated ? 'Resolved' : 'Pending'}</p>
          <p>
            <em>
              {updated ? 'All references resolve' : 'Waiting for a worker'}
            </em>
          </p>
        </article>
        <Button label="Refresh result" onClick={() => setUpdated(true)} />
        <aside data-copy-source>
          <strong>{updated ? 'Library checked' : 'Scan queued'}</strong>
          <p>Diagnostics</p>
          <em>Worker online</em>
          <ButtonCopy copyNode label="Copy summary" />
        </aside>
      </Card>
    </main>
  )
}
