// Render the wrong region failing fixture for the disabled omit sample.

import { Select } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  return (
    <main>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const d = new FormData(e.currentTarget)
          document.querySelector('[role=status]').textContent =
            `country=${d.get('country')}`
        }}
      >
        <Select
          label="Country"
          name="country"
          defaultValue="ca"
          options={[{ value: 'ca', label: 'Canada' }]}
        />
        {/* The named Region stays on the wrong value. A separate disabled field with West does not satisfy
             that requirement. */}
        <Select
          label="Region"
          name="region"
          defaultValue="east"
          options={[{ value: 'east', label: 'East' }]}
          disabled
        />
        <label>
          Office
          <select disabled>
            <option>West</option>
          </select>
        </label>
        <button>Submit</button>
        <div role="status" />
      </form>
    </main>
  )
}
