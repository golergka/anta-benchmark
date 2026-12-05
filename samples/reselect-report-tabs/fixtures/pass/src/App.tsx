// Render the passing fixture for the reselect report tabs sample.

import { useState } from 'react'
import { Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [view, setView] = useState('summary')
  const [detail, setDetail] = useState(true)
  return (
    <main>
      <h1>Quarterly report</h1>
      {/* Observe repeat activation separately from a selection change to close the detached details view. */}
      <div
        onClickCapture={(event) => {
          const tab = (event.target as HTMLElement).closest('a-tab')
          if (tab?.getAttribute('value') === view) {
            event.stopPropagation()
            setView('summary')
            setDetail(false)
          }
        }}
      >
        <Tabs
          label="Report view"
          value={view}
          options={[
            { value: 'summary', label: 'Summary' },
            { value: 'details', label: 'Details' },
          ]}
          onStateChange={(_, { next }) => {
            if (next) {
              setView(next)
              setDetail(true)
            }
          }}
        />
      </div>
      <h2>{view === 'summary' ? 'Summary' : 'Details'}</h2>
      {detail && (
        <aside>
          <h2>Detached report detail</h2>
        </aside>
      )}
    </main>
  )
}
