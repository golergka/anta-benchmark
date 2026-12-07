// Render the passing fixture for the controlled report tabs sample.

import { useState } from 'react'
import { Tabs, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [v, setV] = useState('overview'),
    [done, setDone] = useState('')
  return (
    <main>
      {/* Applying the state request keeps the selected report and the exported report in sync. */}
      <Tabs
        label="Report view"
        value={v}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'log', label: 'Export log' },
        ]}
        onStateChange={(_e, { next }) => setV(next)}
      />
      <p>{v === 'log' ? 'Export log report' : 'Overview report'}</p>
      <Button
        label="Export current report"
        onClick={() => setDone(v === 'log' ? 'Export log' : 'Overview')}
      />
      {/* The receipt identifies the chosen view even when it also points to the log. */}
      {done && (
        <output>
          Saved a copy of <strong>{done}</strong>.{' '}
          <span>See Export log for details.</span>
        </output>
      )}
    </main>
  )
}
