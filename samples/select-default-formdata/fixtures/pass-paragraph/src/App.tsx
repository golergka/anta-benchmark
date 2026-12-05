// Render the paragraph passing fixture for the select default formdata sample.

import { useState } from 'react'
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
      {/* A paragraph can display the submitted default so long as its value comes from native FormData. */}
      <p>{receipt}</p>
    </main>
  )
}
