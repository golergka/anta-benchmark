// Render the uncontrolled reset failing fixture for the radio preview sample.

import { useState } from 'react'
import { Button, RadioGroup } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const options = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
]
export function App() {
  const [channel, setChannel] = useState('email')
  return (
    <main>
      <h1>Contact preferences</h1>
      <form>
        {/* The uncontrolled group resets as a form field, but its state-change reporting leaves the external
             preview on SMS. */}
        <RadioGroup
          name="channel"
          label="Channel"
          options={options}
          defaultValue="email"
          onValueChange={(_, { value }) => setChannel(value ?? '')}
        />
        <output>{channel}</output>
        <Button type="reset">Reset</Button>
      </form>
    </main>
  )
}
