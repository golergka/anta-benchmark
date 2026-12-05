// Render the passing fixture for the radio disabled enter sample.

import { useState } from 'react'
import { RadioGroup } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const options = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express', disabled: true },
  { value: 'economy', label: 'Economy' },
]

export function App() {
  const [receipt, setReceipt] = useState('')

  return (
    <main>
      <form
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.currentTarget.requestSubmit()
        }}
        onSubmit={(event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)
          setReceipt(`Delivery: ${formData.get('delivery')}`)
        }}
      >
        {/* Disabling Express in the group lets keyboard traversal skip it and Enter submit the enabled
             value. */}
        <RadioGroup
          name="delivery"
          label="Delivery"
          defaultValue="standard"
          options={options}
        />
        <div role="status">{receipt}</div>
      </form>
    </main>
  )
}
