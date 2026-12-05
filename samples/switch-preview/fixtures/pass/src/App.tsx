// Render the passing fixture for the switch preview sample.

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
      {/* Apply the controlled state request so the Email alerts Switch and external preview update together. */}
      <Switch
        label="Email alerts"
        checked={alerts}
        onStateChange={(_, { next }) => setAlerts(next)}
      />
      <p>
        Alert preview: <output>{alerts ? 'Enabled' : 'Disabled'}</output>
      </p>
    </main>
  )
}
