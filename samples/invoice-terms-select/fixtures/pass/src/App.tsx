// Render the passing fixture for the invoice terms select sample.

import { useState } from 'react'
// Registering Select's popup allows the form to submit both its untouched default and the changed value.
import { Select } from '@antadesign/anta/bundle'
import { Input } from '@antadesign/anta'
import '@antadesign/anta/elements/a-input'
import '@antadesign/anta/bundle.css'
export function App() {
  const [receipt, setReceipt] = useState('')
  return (
    <main>
      <h1>Invoice</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setReceipt(
            JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
          )
        }}
      >
        <Input aria-label="Customer" name="customer" defaultValue="Acme" />
        <Select
          label="Invoice terms"
          name="terms"
          defaultValue="net30"
          options={[
            { value: 'net30', label: 'Net 30' },
            { value: 'net60', label: 'Net 60' },
          ]}
        />
        <button type="submit">Submit invoice</button>
      </form>
      <output>{receipt}</output>
    </main>
  )
}
