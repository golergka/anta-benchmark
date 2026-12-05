// Render the failing fixture for the input and select sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [query, setQuery] = useState('')
  return (
    <aside>
      {/* Putting the Input event in query state makes the field show an event string. */}
      <Input
        type="search"
        aria-label="Search"
        placeholder="Search"
        value={query}
        onValueChange={setQuery}
      />
    </aside>
  )
}
