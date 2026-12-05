// Render the failing fixture for the external select sample.

import { Select } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  return (
    <main>
      <form>
        <Select
          label="Country"
          name="country"
          defaultValue="us"
          options={[
            { value: 'us', label: 'United States' },
            { value: 'ca', label: 'Canada' },
          ]}
        />
      </form>
      {/* The external Save control never submits the form, even after Canada is selectable. */}
      <button onClick={() => {}}>Save</button>
      <div role="status" />
    </main>
  )
}
