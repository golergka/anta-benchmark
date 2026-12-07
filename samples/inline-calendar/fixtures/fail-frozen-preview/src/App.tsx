// Render selectable ISO date buttons but leave the scheduling draft unchanged.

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
            2026-06-{String(value).padStart(2, '0')}
          </button>
        ))}
      </div>
      <p>
        Draft date: <output>2026-06-10</output>
      </p>
    </main>
  )
}
