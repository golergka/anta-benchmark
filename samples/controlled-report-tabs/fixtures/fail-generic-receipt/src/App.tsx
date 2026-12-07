// Update an export count while reporting the same pair of views each time.

import { useState } from 'react'
import { Tabs, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [view, setView] = useState('overview')
  const [count, setCount] = useState(0)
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
      <Button
        label="Export current report"
        onClick={() => setCount(count + 1)}
      />
      {/* Each update names both views regardless of the tab that was selected. */}
      {count > 0 && <output>Export {count}: Overview and Export log</output>}
    </main>
  )
}
