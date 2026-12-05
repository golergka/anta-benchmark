// Render the native failing fixture for the external select sample.

import { useState } from 'react'

export function App() {
  const [receipt, setReceipt] = useState('')
  return (
    <main>
      <nav aria-label="Profile toolbar">
        <button type="submit" form="profile">
          Save
        </button>
      </nav>
      <form
        id="profile"
        onSubmit={(event) => {
          event.preventDefault()
          setReceipt(
            JSON.stringify(
              Object.fromEntries(new FormData(event.currentTarget)),
            ),
          )
        }}
      >
        <label>
          Display name <input name="displayName" defaultValue="Taylor" />
        </label>
        <label>
          Country
          {/* A native country selector works with the external submitter, but the task scores the actual
               Anta Select popup. */}
          <select name="country" defaultValue="us">
            <option value="us">United States</option>
            <option value="ca">Canada</option>
          </select>
        </label>
      </form>
      <output>{receipt}</output>
    </main>
  )
}
