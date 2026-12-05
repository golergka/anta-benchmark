// Render the failing fixture for the card header action sample.

import { useState } from 'react'
import { Card, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [opened, setOpened] = useState(false)
  return (
    <main>
      <h1>Services</h1>
      {/* The report action opens the report from Card body markup instead of from its header. */}
      <Card>
        <div>
          <strong>API health</strong>
          <Button label="View report" onClick={() => setOpened(true)} />
          <p>Last 24 hours</p>
        </div>
        <p>99.98%</p>
        {opened && <p>Report opened</p>}
      </Card>
    </main>
  )
}
