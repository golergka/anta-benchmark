// Render the stale receipt failing fixture for the onboarding settings sample.

'use client'

import * as React from 'react'
import { Button, configure } from '@antadesign/anta/bundle'
import { useState } from 'react'

configure(React.createElement, React.Fragment, React, { hydratingEvents: true })

export default function Settings() {
  const [email, setEmail] = useState('team@example.com')
  const [saved, setSaved] = useState('')
  // Save confirms the previous address even after editing, while the first render still exposes the field.
  const save = () => setSaved('team@example.com')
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
      <Button label="Save" onClick={save} />
      {saved && <p role="status">Saved {saved}</p>}
    </main>
  )
}
