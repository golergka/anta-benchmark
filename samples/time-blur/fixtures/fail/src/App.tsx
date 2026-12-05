// Render the failing fixture for the time blur sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [value, setValue] = useState('09:30')
  const [error, setError] = useState('')
  return (
    <main>
      <h1>Reminder time</h1>
      <Input
        label="Reminder time"
        value={value}
        onValueChange={(_, attrs) => {
          setValue(attrs.value)
          if (attrs.value) setError('')
        }}
      />
      {/* This fallback reports an incomplete edit as midnight without exposing the expected error. */}
      <p>Time: {value || '00:00'}</p>
    </main>
  )
}
