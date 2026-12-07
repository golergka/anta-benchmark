// Render the passing fixture for the scrolling card action sample.

import { useState } from 'react'
import { Card, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [t, setT] = useState('Before refresh')
  return (
    <main>
      <h1>Service health</h1>
      <aside aria-label="Status feed">
        <p>Last refreshed: Yesterday</p>
      </aside>
      <Card
        header={
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {/* The app chooses its own title for the Card. */}
            <span>System status</span>
            {/* Refresh updates the timestamp without requiring a scroll through the Card history. */}
            <Button label="Refresh" onClick={() => setT('Updated just now')} />
          </div>
        }
        subtitle="Current incidents"
      >
        <div
          aria-label="Incident history"
          style={{ height: 100, overflow: 'auto' }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <p key={i}>Incident {i + 1}</p>
          ))}
        </div>
        <p>Last refreshed: {t}</p>
      </Card>
    </main>
  )
}
