// Render a working assignment form using Anta's autocomplete composition.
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
        suggestions={['Alex', { value: 'Blair', disabled: true }, 'Casey']}
      />
      <Button onClick={() => setSubmitted(value)}>Assign</Button>
      <Button onClick={() => setValue('Alex')}>Reset</Button>
      <p>{submitted && `Assigned: ${submitted}`}</p>
    </main>
  )
}
