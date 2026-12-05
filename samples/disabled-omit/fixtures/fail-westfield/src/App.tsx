// Render the westfield failing fixture for the disabled omit sample.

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
        {/* Westfield intentionally differs from the exact Region value West. Native FormData still excludes
             the disabled control. */}
        <Select
          label="Region"
          name="region"
          defaultValue="west"
          options={[{ value: 'west', label: 'Westfield' }]}
          disabled
        />
        <button>Submit</button>
        <div role="status" />
      </form>
    </main>
  )
}
