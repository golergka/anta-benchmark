// Render the failing fixture for the switch tone sample.

import { Switch } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <main>
      <h1>Notification settings</h1>
      <Switch label="Email digest" tone="brand" defaultChecked />
      <Switch label="Product updates" />
      {/* Brand tone applies to both states without a selected-only scope, so the off border or thumb differs
           from the neutral Switch. */}
      <Switch label="Security alerts" tone="brand" />
    </main>
  )
}
