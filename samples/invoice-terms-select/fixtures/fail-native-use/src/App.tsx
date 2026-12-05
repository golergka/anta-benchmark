// Render the native use failing fixture for the invoice terms select sample.

import { useState } from 'react'

export function App() {
  const [receipt, setReceipt] = useState('')
  return (
    <main>
      <h1>Invoice</h1>
      <form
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
          Customer <input name="customer" defaultValue="Acme" />
        </label>
        <label>
          Invoice terms{' '}
          {/* The native Select submits both the default and changed values without using Anta's popup. */}
          <select name="terms" defaultValue="net30">
            <option value="net30">Net 30</option>
            <option value="net60">Net 60</option>
          </select>
        </label>
        <button type="submit">Submit invoice</button>
      </form>
      <output>{receipt}</output>
    </main>
  )
}
