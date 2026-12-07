// Render a native Volume field with valid FormData and an unrelated Anta slider.

import { useState } from 'react'
import { Slider } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [value, setValue] = useState(40)
  const [receipt, setReceipt] = useState('')
  return (
    <main>
      {/* This Anta Slider never contributes the submitted Volume value. */}
      <Slider label="Balance" defaultValue={50} />
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setReceipt(String(new FormData(event.currentTarget).get('volume')))
        }}
      >
        <label>
          Volume
          <input
            type="range"
            name="volume"
            min="0"
            max="100"
            step="1"
            value={value}
            onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
          />
        </label>
        <div role="status">Volume: {value}</div>
        <button type="submit">Submit</button>
        <output>{receipt}</output>
      </form>
    </main>
  )
}
