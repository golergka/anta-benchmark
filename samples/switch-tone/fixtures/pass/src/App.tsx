// Render the passing fixture for the switch tone sample.

import { Switch } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <main>
      <h1>Notification settings</h1>
      <Switch label="Email digest" tone="brand" defaultChecked />
      <Switch label="Product updates" />
      {/* Selected-only tone keeps the off border and thumb neutral and uses the brand track when on. */}
      <Switch label="Security alerts" tone="brand" toneScope="selected" />
    </main>
  )
}
