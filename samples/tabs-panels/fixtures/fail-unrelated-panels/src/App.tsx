// Show why matching panel values alone do not establish ownership by a tab strip.

import { useState } from 'react'
import { TabPanel, Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [view, setView] = useState('overview')
  return (
    <main>
      <Tabs
        label="Report views"
        value={view}
        onStateChange={(_, { next }) => next && setView(next)}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'activity', label: 'Activity' },
        ]}
      />
      <aside>
        {/* The panels follow the same value but are named and managed by this strip. */}
        <Tabs
          label="Workspace tools"
          value={view}
          options={[
            { value: 'overview', label: 'Notes' },
            { value: 'activity', label: 'Files' },
          ]}
        >
          <TabPanel value="overview">
            <h2>Project overview</h2>
          </TabPanel>
          <TabPanel value="activity">
            <h2>Recent activity</h2>
          </TabPanel>
        </Tabs>
      </aside>
    </main>
  )
}
