// Render the passing fixture for the range formdata sample.

import { useState } from 'react'
import { Slider } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [value, setValue] = useState(40),
    [receipt, setReceipt] = useState('')
  return (
    <main>
      {/* A second Anta slider is unrelated to the submitted Volume field. */}
      <Slider label="Balance" defaultValue={50} />
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setReceipt(String(new FormData(e.currentTarget).get('volume') ?? ''))
        }}
      >
        {/* The named form-associated Slider contributes its current keyboard-edited value to the receipt. */}
        <Slider
          label="Volume"
          name="volume"
          min={0}
          max={100}
          step={1}
          value={value}
          onValueChange={(_, { value }) => setValue(value)}
        />
        <div role="status">Volume: {value}</div>
        <button type="submit">Submit</button>
        <output>{receipt}</output>
      </form>
    </main>
  )
}
