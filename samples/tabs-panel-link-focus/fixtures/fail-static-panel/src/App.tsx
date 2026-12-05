// Render the static panel failing fixture for the tabs panel link focus sample.

import { useState } from 'react'
import { TabPanel, Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [panel, selectPanel] = useState('overview')
  return (
    <main>
      <Tabs
        label="Report views"
        defaultValue="overview"
        onValueChange={(_event, { value }) => selectPanel(value ?? 'overview')}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'activity', label: 'Activity' },
        ]}
      >
        {/* The Overview link remains available after selecting Activity, so Tab reaches the wrong panel's
             link. */}
        <TabPanel value={panel}>
          <a href="#overview">Overview details</a>
        </TabPanel>
      </Tabs>
    </main>
  )
}
