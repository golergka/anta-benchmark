// Render the failing fixture for the tab pin actions sample.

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
        /* The pin action sits in the tab activation target and can change the selection as it toggles. */
        <button
          key={value}
          aria-label={`Pin ${label}`}
          aria-pressed={pinned[value]}
          onClick={() => {
            setView(value)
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
