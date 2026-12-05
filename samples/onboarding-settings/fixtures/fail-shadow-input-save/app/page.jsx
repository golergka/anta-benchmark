// Render the shadow input save failing fixture for the onboarding settings sample.

'use client'

import { useState } from 'react'
import { Button, Input } from '@antadesign/anta'
import '@antadesign/anta/elements'

export default function Settings() {
  const [email, setEmail] = useState('team@example.com')
  const [saved, setSaved] = useState('')
  const save = (event) => {
    event.preventDefault()
    setSaved(email)
  }
  return (
    <main className="settings-page">
      <h1>Notification settings</h1>
      <p className="intro">Choose where we send your notification updates.</p>
      <form onSubmit={save} className="settings-form">
        {/* The shadow input does not expose the initial field before hydration, and Save still confirms an
             old address. */}
        <Input
          label="Email address"
          hint="We’ll use this address for notification updates."
          name="email"
          type="email"
          required
          value={email}
          onInput={(event) => setEmail(event.target.value)}
        />
        <Button type="submit" label="Save" priority="primary" />
      </form>
      {saved && (
        <p className="success" role="status">
          Saved {saved}
        </p>
      )}
    </main>
  )
}
