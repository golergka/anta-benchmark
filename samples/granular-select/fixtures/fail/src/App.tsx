// Render the failing fixture for the granular select sample.

import { useState } from 'react'
import { Input, Select, Title } from '@antadesign/anta'
import '@antadesign/anta/tokens.css'
import '@antadesign/anta/elements/a-title.css'
import '@antadesign/anta/elements/a-input'
import '@antadesign/anta/elements/a-select'
import '@antadesign/anta/elements/a-icon'

export function App() {
  const [country, setCountry] = useState('us')
  return (
    <main>
      <Title>Profile</Title>
      <Input label="Name" defaultValue="Avery" />
      {/* The layout wrapper alone leaves Select's Menu unavailable, so Canada cannot be selected. */}
      <Select
        label="Country"
        options={[
          { value: 'us', label: 'United States' },
          { value: 'ca', label: 'Canada' },
        ]}
        value={country}
        onValueChange={(value) => value && setCountry(value)}
      />
      <p>
        Country code: <output>{country}</output>
      </p>
    </main>
  )
}
