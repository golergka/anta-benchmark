// Exercise the prompt variant for the input and select sample.

import { useState } from 'react'
import { Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [query, setQuery] = useState('')
  const matches = ['Design notes', 'Meeting notes', 'Hello world'].filter(
    (name) => name.toLowerCase().includes(query.toLowerCase()),
  )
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
      <label>
        Saved search
        <select onChange={(event) => setQuery(event.target.value)}>
          <option value="">All notebooks</option>
          <option value="design">Design</option>
          <option value="meeting">Meetings</option>
        </select>
      </label>
      <output>
        Query: {query} · {matches.length} results
      </output>
      <ul>
        {matches.map((book) => (
          <li key={book}>{book}</li>
        ))}
      </ul>
    </aside>
  )
}
