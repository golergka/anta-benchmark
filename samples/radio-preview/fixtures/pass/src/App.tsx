// Render the passing fixture for the radio preview sample.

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
    <section aria-label="Contact preferences">
      <h1>Contact preferences</h1>
      <form>
        {/* Apply the controlled selection request and let reset restore the original channel and readout. */}
        <RadioGroup
          name="channel"
          label="Channel"
          options={options}
          defaultValue="email"
          onStateChange={(_, { next }) => setChannel(next ?? '')}
        />
        <output>{channel}</output>
        <Button type="reset">Reset</Button>
      </form>
    </section>
  )
}
