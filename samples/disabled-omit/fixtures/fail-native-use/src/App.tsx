// Render the native use failing fixture for the disabled omit sample.

import { useState } from 'react'
export function App() {
  const [result, setResult] = useState('')
  return (
    <main>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const d = new FormData(e.currentTarget)
          setResult(`country=${d.get('country')}`)
        }}
      >
        <label>
          Country
          {/* Native select controls preserve form semantics but provide no Anta Menu for the selectors. */}
          <select name="country" defaultValue="ca">
            <option value="ca">Canada</option>
          </select>
        </label>
        <label>
          Region
          <select name="region" defaultValue="west" disabled>
            <option value="west">West</option>
          </select>
        </label>
        <button>Submit</button>
      </form>
      <output>{result}</output>
    </main>
  )
}
