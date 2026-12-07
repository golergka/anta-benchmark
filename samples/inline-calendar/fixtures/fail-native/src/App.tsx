// Render an inline day picker that updates the draft without an Anta Calendar.

import { useState } from 'react'

export function App() {
  const [day, setDay] = useState(10)
  return (
    <main>
      <h1>Schedule</h1>
      <div role="group" aria-label="June 2026">
        {Array.from({ length: 30 }, (_, index) => index + 1).map((value) => (
          <button
            key={value}
            aria-pressed={value === day}
            onClick={() => setDay(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <p>Draft date: 2026-06-{String(day).padStart(2, '0')}</p>
    </main>
  )
}
