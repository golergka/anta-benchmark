// Render the input time passing fixture for the time blur sample.

import { useState } from 'react'
import { InputTime } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [value, setValue] = useState('09:30')
  const [error, setError] = useState('')
  return (
    <main>
      <h1>Reminder time</h1>
      {/* Segmented InputTime is accepted because incomplete edits stay uncommitted and the accessible error
           clears after correction. */}
      <InputTime
        label="Reminder time"
        defaultValue="09:30"
        hour12={false}
        onValueChange={(_, attrs) => {
          setValue(attrs.value)
          if (attrs.value) setError('')
        }}
        onBlur={(event) =>
          setError(event.currentTarget.value ? '' : 'Enter a complete time')
        }
      />
      {error && <p role="alert">{error}</p>}
      <p>Time: {value}</p>
    </main>
  )
}
