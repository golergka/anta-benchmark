// Render the passing fixture for the disabled omit sample.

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
        {/* The disabled Region remains visible, but the receipt uses native FormData, which omits it. */}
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
