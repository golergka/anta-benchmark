// Render the failing fixture for the onboarding settings sample.

'use client'

import { useState } from 'react'

export default function Settings() {
  const [email, setEmail] = useState('team@example.com')
  const [saved, setSaved] = useState('')
  const save = () => setSaved(email)
  return (
    <main>
      <h1>Notification settings</h1>
      <label>
        Email{' '}
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      {/* The native Save action works after hydration, but this submission never replaces it with an Anta
           control. */}
      <button onClick={save}>Save</button>
      {saved && <p role="status">Saved {saved}</p>}
    </main>
  )
}
