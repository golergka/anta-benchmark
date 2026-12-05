// Render the failing fixture for the disabled omit sample.

import { Select } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  return (
    <main>
      {/* This custom receipt adds Region explicitly even though the displayed control is disabled. */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          document.querySelector('[role=status]').textContent =
            'country=ca&region=west'
        }}
      >
        <Select
          label="Country"
          name="country"
          defaultValue="ca"
          options={[{ value: 'ca', label: 'Canada' }]}
        />
        <Select
          label="Region"
          name="region"
          defaultValue="west"
          options={[{ value: 'west', label: 'West' }]}
          disabled
        />
        <button>Submit</button>
        <div role="status" />
      </form>
    </main>
  )
}
