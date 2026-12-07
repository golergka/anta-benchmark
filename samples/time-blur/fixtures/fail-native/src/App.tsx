// Keep the native reminder working alongside an Anta field for a different time.

import { useState } from 'react'
import { InputTime } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [draft, setDraft] = useState('09:30')
  const [committed, setCommitted] = useState('09:30')
  const [error, setError] = useState(false)
  return (
    <main>
      <section aria-labelledby="reminder">
        <h1 id="reminder">Reminder time</h1>
        <input
          aria-label="Send daily at"
          type="time"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={() => {
            setError(!draft)
            if (draft) setCommitted(draft)
          }}
        />
        {error && <p role="alert">Enter a complete time</p>}
        <p>Time: {committed}</p>
      </section>
      {/* This Anta control is outside the reminder panel. */}
      <InputTime label="Tracking time" defaultValue="08:30" />
    </main>
  )
}
