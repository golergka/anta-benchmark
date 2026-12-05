// Render the passing fixture for the select default formdata sample.

import { useState } from 'react'
// Registering the Select popup and submit control lets an untouched default reach native FormData.
import { Button, Select } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [receipt, setReceipt] = useState('')
  return (
    <main>
      <form
        aria-label="Plan selection"
        onSubmit={(event) => {
          event.preventDefault()
          setReceipt(
            String(new FormData(event.currentTarget).get('plan') ?? ''),
          )
        }}
      >
        <Select
          label="Plan"
          name="plan"
          defaultValue="standard"
          options={[
            { value: 'standard', label: 'Standard' },
            { value: 'pro', label: 'Pro' },
          ]}
        />
        <Button label="Submit" type="submit" />
      </form>
      <output>{receipt}</output>
    </main>
  )
}
