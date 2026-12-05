// Render the failing fixture for the controlled report tabs sample.

import { useState } from 'react'
import { Tabs, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [v, setV] = useState('overview'),
    [done, setDone] = useState('')
  return (
    <main>
      {/* The post-change callback cannot accept the controlled selection request, so export stays on the old
           view. */}
      <Tabs
        label="Report view"
        value={v}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'log', label: 'Export log' },
        ]}
        onValueChange={(_e, { value }) => setV(value)}
      />
      <p>{v === 'log' ? 'Export log report' : 'Overview report'}</p>
      <Button
        label="Export current report"
        onClick={() =>
          setDone(v === 'log' ? 'Exported Export log' : 'Exported Overview')
        }
      />
      {done && <p>{done}</p>}
    </main>
  )
}
