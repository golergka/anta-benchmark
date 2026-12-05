// Render the failing fixture for the responsive card sample.

import { useState } from 'react'
import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [opened, setOpened] = useState(false)
  return (
    /* The title is rebuilt inside the Card body and its fixed-width content can clip on narrow screens. */
    <Card style={{ width: 220 }}>
      <div style={{ width: 420 }}>
        <b>API health</b>
        <small>Last 24 hours</small>
        <p>99.98%</p>
        <button aria-label="View report" onClick={() => setOpened(true)}>
          View report
        </button>
        {opened && <p>Report opened</p>}
      </div>
    </Card>
  )
}
