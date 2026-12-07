// Render the failing fixture for the tabs panels sample.

import { useState } from 'react'
// The wrappers are unregistered, so clicking the tabs cannot reveal the matching panel.
import { TabPanel, Tabs } from '@antadesign/anta/components'
import '@antadesign/anta/bundle.css'

export function App() {
  const [view, setView] = useState('overview')
  return (
    <main>
      <Tabs
        label="Report views"
        value={view}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'activity', label: 'Activity' },
        ]}
        onStateChange={(_event, { next }) => {
          if (next) setView(next)
        }}
      >
        <TabPanel value="overview">
          <h2>Project overview</h2>
        </TabPanel>
        <TabPanel value="activity">
          <h2>Recent activity</h2>
        </TabPanel>
      </Tabs>
    </main>
  )
}
