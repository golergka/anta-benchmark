// Render a assignment form with a disabled Casey suggestion using Anta's autocomplete composition.
import { useState } from 'react'
import { Button, InputAutocomplete } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [value, setValue] = useState('Alex')
  const [submitted, setSubmitted] = useState('')
  return (
    <main>
      <h1>Assignment</h1>
      <InputAutocomplete
        label="Assignee"
        value={value}
        onValueChange={setValue}
        suggestions={['Alex', 'Blair', { value: 'Casey', disabled: true }]}
      />
      <Button onClick={() => setSubmitted(value)}>Assign</Button>
      <Button onClick={() => setValue('Alex')}>Reset</Button>
      <p>{submitted && `Assigned: ${submitted}`}</p>
    </main>
  )
}
