// Render the entered serial failing fixture for the registration toggle sample.

import { useState } from 'react'
import { Checkbox, Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [enabled, setEnabled] = useState(false)
  const [serial, setSerial] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (enabled && !serial.trim()) {
      setError('Serial number is required.')
      return
    }

    setError('')
    setResult(enabled ? `Serial: ${serial}` : 'Serial: none')
  }

  return (
    <main>
      {/* Empty input is blocked, but a valid serial leaves the receipt at its original value. */}
      <form onSubmit={handleSubmit}>
        <Checkbox
          label="Register this device"
          checked={enabled}
          onStateChange={(_, { next }) => setEnabled(next === true)}
        />
        <Input
          label="Serial number"
          name="serial"
          value={serial}
          formValue={enabled ? serial : null}
          onInput={(event) => setSerial(event.target.value)}
          status={error ? 'critical' : 'neutral'}
          hint={error || undefined}
        />
        <button type="submit">Submit</button>
        {error && <p role="alert">{error}</p>}
        <div role="status">{result}</div>
      </form>
    </main>
  )
}
