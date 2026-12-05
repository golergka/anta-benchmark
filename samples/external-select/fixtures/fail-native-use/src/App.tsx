// Render the native use failing fixture for the external select sample.

import { useState } from 'react'
export function App() {
  const [result, setResult] = useState('')
  return (
    <main>
      <form
        id="profile"
        onSubmit={(e) => {
          e.preventDefault()
          setResult(String(new FormData(e.currentTarget).get('country')))
        }}
      >
        <label>
          Country
          {/* This native selector participates in FormData without using Anta's Menu behind Select. */}
          <select name="country" defaultValue="us">
            <option value="us">United States</option>
            <option value="ca">Canada</option>
          </select>
        </label>
      </form>
      <button type="submit" form="profile">
        Save
      </button>
      <output>{result}</output>
    </main>
  )
}
