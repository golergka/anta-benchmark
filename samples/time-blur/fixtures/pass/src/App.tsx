// Render the passing fixture for the time blur sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [value, setValue] = useState('09:30')
  const [error, setError] = useState('')
  return (
    <main>
      <h1>Reminder time</h1>
      {/* Wait until blur to report incomplete time accessibly and clear the error after correction. */}
      <Input
        label="Reminder time"
        value={value}
        onValueChange={(_, attrs) => {
          setValue(attrs.value)
          if (attrs.value) setError('')
        }}
        onBlur={() => setError(value ? '' : 'Enter a complete time')}
      />
      {error && <p role="alert">{error}</p>}
      <p>Time: {value}</p>
    </main>
  )
}
