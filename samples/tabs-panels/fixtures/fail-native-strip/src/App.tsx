// Switch the report using native tabs while rendering an unrelated Anta strip.

import { useState } from 'react'
import { Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const views = [
  { value: 'overview', label: 'Overview', heading: 'Project overview' },
  { value: 'activity', label: 'Activity', heading: 'Recent activity' },
]

export function App() {
  const [view, setView] = useState('overview')
  return (
    <main>
      {/* This strip is unrelated to the two native report tabs. */}
      <Tabs
        label="Workspace tools"
        defaultValue="notes"
        options={[
          { value: 'notes', label: 'Notes' },
          { value: 'files', label: 'Files' },
        ]}
      />
      <div role="tablist" aria-label="Report views">
        {views.map(({ value, label }) => (
          <button
            key={value}
            id={`${value}-tab`}
            role="tab"
            type="button"
            aria-controls={`${value}-panel`}
            aria-selected={view === value}
            onClick={() => setView(value)}
          >
            {label}
          </button>
        ))}
      </div>
      {views.map(({ value, heading }) => (
        <section
          key={value}
          id={`${value}-panel`}
          role="tabpanel"
          aria-labelledby={`${value}-tab`}
          hidden={view !== value}
        >
          <h2>{heading}</h2>
        </section>
      ))}
    </main>
  )
}
