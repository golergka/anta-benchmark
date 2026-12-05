// Render the callback failing fixture for the checkbox reset preview sample.

import { useState } from 'react'
import { Button, Checkbox } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [enabled, setEnabled] = useState(true)
  return (
    <main>
      <h1>Notifications</h1>
      <form onReset={() => setEnabled(true)}>
        {/* Reading the event target in the post-change callback still leaves the controlled request
             unapplied. */}
        <Checkbox
          name="notifications"
          checked={enabled}
          onChange={(event) => setEnabled(event.currentTarget.checked)}
        >
          Notifications
        </Checkbox>
        <p role="status">
          Notifications are {enabled ? 'enabled' : 'disabled'}
        </p>
        <Button type="reset">Reset</Button>
      </form>
    </main>
  )
}
