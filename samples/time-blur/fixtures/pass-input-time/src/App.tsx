// Render the input time passing fixture for the time blur sample.

import { useState } from 'react'
import { InputTime } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [value, setValue] = useState('09:30')
  const [error, setError] = useState('')
  return (
    <main>
      <section aria-labelledby="reminder">
        <header>
          <h1 id="reminder">Reminder time</h1>
          {/* The Time group owns the description. Its label differs from the panel heading. */}
          <InputTime
            label="Time"
            defaultValue="09:30"
            hour12={false}
            aria-describedby={error ? 'time-error' : undefined}
            onValueChange={(_, attrs) => {
              if (attrs.value) {
                setValue(attrs.value)
                setError('')
              }
            }}
            onBlur={(event) =>
              setError(event.currentTarget.value ? '' : 'Enter a complete time')
            }
          />
          {error && <p id="time-error">{error}</p>}
        </header>
        <p>
          Time: <output>{value}</output>
        </p>
      </section>
    </main>
  )
}
