// Render the failing fixture for the tabs registration sample.

import { useState } from 'react'
// The tab strip remains unregistered. The app can Jump, but the tab keyboard behavior is unavailable.
import { Tabs } from '@antadesign/anta'
import '@antadesign/anta/bundle.css'
export function App() {
  const [view, setView] = useState('overview')
  return (
    <main>
      <button onClick={() => setView('activity')}>Jump to Activity</button>
      <Tabs
        label="Views"
        value={view}
        options={['overview', 'activity', 'settings'].map((value) => ({
          value,
          label: value[0].toUpperCase() + value.slice(1),
        }))}
        onStateChange={(_, { next }) => next && setView(next)}
      />
      <h2>{view[0].toUpperCase() + view.slice(1)}</h2>
    </main>
  )
}
