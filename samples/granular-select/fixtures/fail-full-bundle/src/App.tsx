// Render the full bundle failing fixture for the granular select sample.

import { useState } from 'react'
// Bundling all elements restores Select behavior, but the source check requires granular imports.
import { Input, Select, Title } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [country, setCountry] = useState('us')
  return (
    <main>
      <Title>Profile</Title>
      <Input label="Name" defaultValue="Avery" />
      <Select
        label="Country"
        value={country}
        onValueChange={setCountry}
        options={[
          { value: 'us', label: 'United States' },
          { value: 'ca', label: 'Canada' },
        ]}
      />
      <p>
        Country code: <output>{country}</output>
      </p>
    </main>
  )
}
