// Render the on input fixture for the input and select sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [query, setQuery] = useState('')
  return (
    <aside>
      {/* The DOM input event provides current text through the input element, so this Anta Input keeps
           search text intact. */}
      <Input
        type="search"
        label="Search"
        placeholder="Search your feed"
        clearable
        value={query}
        onInput={(event) => setQuery(event.currentTarget.value)}
      />
    </aside>
  )
}
