// Render the passing fixture for the input reset sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [p, setP] = useState('Ada')
  return (
    <main>
      {/* A form reset restores preview state as well as the field's initial value. */}
      <form onReset={() => setTimeout(() => setP('Ada'))}>
        <Input
          label="Name"
          defaultValue="Ada"
          onInput={(e) => setP(e.target.value)}
        />
        <button type="reset">Reset</button>
      </form>
      <p>Preview: {p}</p>
    </main>
  )
}
