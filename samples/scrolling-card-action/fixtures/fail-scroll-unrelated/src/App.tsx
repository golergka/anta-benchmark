// Let Refresh work while an unrelated region scrolls instead of the incidents.

import { useState } from 'react'
import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [refreshed, setRefreshed] = useState('09:30')
  return (
    <Card header={<h2>Service health</h2>} subtitle="Current incidents">
      <button onClick={() => setRefreshed('09:45')}>Refresh</button>
      <p>Last refreshed: {refreshed}</p>
      {/* A separate scroller does not make the actual incident list scrollable. */}
      <section
        aria-label="On-call notes"
        style={{ height: 50, overflowY: 'auto' }}
      >
        <p>Network rotation</p>
        <p>Storage rotation</p>
        <p>Database rotation</p>
      </section>
      <section aria-label="Current incidents">
        <ul>
          {Array.from({ length: 12 }, (_, i) => (
            <li key={i}>Incident {i + 1}</li>
          ))}
        </ul>
      </section>
    </Card>
  )
}
