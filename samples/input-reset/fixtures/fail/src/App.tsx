// Render the failing fixture for the input reset sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [name, setName] = useState('Ada')
  const [preview, setPreview] = useState('Ada')
  return (
    <main>
      {/* Reset restores the field but leaves the separate preview at its edited value. */}
      <form
        onReset={(event) => {
          event.preventDefault()
          setName('Ada')
        }}
      >
        <Input
          label="Name"
          value={name}
          onValueChange={(_event, { value }) => {
            setName(value)
            setPreview(value)
          }}
        />
        <button type="reset">Reset</button>
      </form>
      <p>Preview: {preview}</p>
    </main>
  )
}
