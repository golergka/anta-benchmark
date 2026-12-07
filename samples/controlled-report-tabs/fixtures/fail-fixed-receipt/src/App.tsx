// Switch the selected report correctly while recording a fixed export receipt.

import { useState } from 'react'
import { Tabs, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [view, setView] = useState('overview')
  const [receipt, setReceipt] = useState('')
  return (
    <main>
      <Tabs
        label="Report view"
        value={view}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'log', label: 'Export log' },
        ]}
        onStateChange={(_, { next }) => next && setView(next)}
      />
      <p>{view === 'log' ? 'Export log report' : 'Overview report'}</p>
      {/* The first export looks correct. The next export still records Overview. */}
      <Button
        label="Export current report"
        onClick={() => setReceipt('Saved a copy of Overview')}
      />
      {receipt && <output>{receipt}</output>}
    </main>
  )
}
