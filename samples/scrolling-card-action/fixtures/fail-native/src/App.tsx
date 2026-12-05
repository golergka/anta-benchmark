// Render the native failing fixture for the scrolling card action sample.

import { useState } from 'react'
export function App() {
  const [time, setTime] = useState('Before refresh')
  return (
    <main>
      <header>
        <span>Service health</span>
        {/* The native Refresh action stays outside the scrolling history and updates the time, but there is
             no Anta Card. */}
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
