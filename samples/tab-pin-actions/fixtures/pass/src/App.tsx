// Render the passing fixture for the tab pin actions sample.

import { useState } from 'react'
import { Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [view, setView] = useState('open')
  const [pinned, setPinned] = useState<Record<string, boolean>>({
    open: false,
    shared: false,
  })
  return (
    <main>
      <h1>Projects</h1>
      <Tabs
        label="Project view"
        value={view}
        options={[
          { value: 'open', label: 'Open' },
          { value: 'shared', label: 'Shared' },
        ]}
        onStateChange={(_, { next }) => next && setView(next)}
      />
      {[
        ['open', 'Open'],
        ['shared', 'Shared'],
      ].map(([value, label]) => (
        /* The pin control has its own activation target, so changing its state does not select the adjacent
            tab. */
        <button
          key={value}
          aria-label={`Pin ${label}`}
          aria-pressed={pinned[value]}
          onClick={() => {
            setPinned((state) => ({ ...state, [value]: !state[value] }))
          }}
        >
          Pin
        </button>
      ))}
      <h2>{view === 'open' ? 'Open' : 'Shared'}</h2>
    </main>
  )
}
