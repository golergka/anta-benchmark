// Render the failing fixture for the switch preview sample.

import { useState } from 'react'
import { Switch } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [alerts, setAlerts] = useState(false)
  return (
    <main>
      <h1>Notifications</h1>
      <Switch
        label="Sounds"
        defaultChecked
        onValueChange={(_, { checked }) => console.log(checked)}
      />
      {/* The handler waits for an applied change before updating the controlled value, so neither Switch nor
           preview toggles. */}
      <Switch
        label="Email alerts"
        checked={alerts}
        onValueChange={(_, { checked }) => setAlerts(checked)}
      />
      <p>
        Alert preview: <output>{alerts ? 'Enabled' : 'Disabled'}</output>
      </p>
    </main>
  )
}
