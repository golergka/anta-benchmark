// Render the native failing fixture for the scrolling card action sample.

import { useState } from 'react'
import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [time, setTime] = useState('Before refresh')
  return (
    <main>
      {/* The familiar title appears on an unrelated Anta Card. */}
      <Card header={<h2>Service health</h2>}>On-call contacts</Card>
      <header>
        <span>System status</span>
        {/* The native Refresh action and incident history share their own surface. */}
        <button onClick={() => setTime('Updated just now')}>Refresh</button>
      </header>
      <div
        aria-label="Incident history"
        style={{ height: 100, overflow: 'auto' }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>Incident {i + 1}</p>
        ))}
      </div>
      <p>Last refreshed: {time}</p>
    </main>
  )
}
