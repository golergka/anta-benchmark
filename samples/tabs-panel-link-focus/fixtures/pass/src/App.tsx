// Render the passing fixture for the tabs panel link focus sample.

import { TabPanel, Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <main>
      <Tabs
        label="Report views"
        defaultValue="overview"
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'activity', label: 'Activity' },
        ]}
      >
        {/* Only the selected panel exposes its link, so Tab reaches the link for the active view. */}
        <TabPanel value="overview">
          <a href="#overview">Overview details</a>
        </TabPanel>
        <TabPanel value="activity">
          <a href="#activity">Activity details</a>
        </TabPanel>
      </Tabs>
    </main>
  )
}
