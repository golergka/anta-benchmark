// Expose a valid edit in a separate message while leaving the reminder summary stale.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [draft, setDraft] = useState('09:30')
  const [validated, setValidated] = useState('')
  const [error, setError] = useState(false)
  return (
    <main>
      <h1>Reminder time</h1>
      <Input
        label="Time"
        value={draft}
        onValueChange={(_, { value }) => setDraft(value)}
        onBlur={() => {
          setError(!draft)
          setValidated(draft)
        }}
      />
      {error && <p role="alert">Enter a complete time</p>}
      {/* Acknowledging the new value leaves the actual summary unchanged. */}
      {validated && <p>Valid entry: {validated}</p>}
      <p>Reminder: 09:30</p>
    </main>
  )
}
