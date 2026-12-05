// Render the passing fixture for the card header action sample.

import { useState } from 'react'
import { Card, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [opened, setOpened] = useState(false)
  return (
    <main>
      <h1>Services</h1>
      {/* The report action belongs to the Card header and the separate subtitle remains in the title region. */}
      <Card
        header={
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span>API health</span>
            <Button label="View report" onClick={() => setOpened(true)} />
          </div>
        }
        subtitle="Last 24 hours"
      >
        <p>99.98%</p>
        {opened && <p>Report opened</p>}
      </Card>
    </main>
  )
}
