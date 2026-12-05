// Render the passing fixture for the input and select sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [query, setQuery] = useState('')
  return (
    <aside>
      {/* Read the Input value from callback detail so all search edits preserve text. */}
      <Input
        type="search"
        aria-label="Search"
        placeholder="Search"
        value={query}
        onValueChange={(_, detail) => setQuery(detail.value)}
      />
    </aside>
  )
}
