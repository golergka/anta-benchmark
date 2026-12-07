// Render the passing fixture for the tab panel card sample.

import { Card, Tabs, TabPanel } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const tabs = [
  { value: 'profile', label: 'Profile' },
  { value: 'security', label: 'Security' },
]
export function App() {
  return (
    <main style={{ background: '#eef1f5', minHeight: '100vh', padding: 24 }}>
      <h1>Account</h1>
      <Card header="Summary" style={{ background: 'white', padding: 24 }}>
        <p>Account overview</p>
      </Card>
      <h2>Settings</h2>
      <Tabs label="Settings" options={tabs} defaultValue="profile">
        {/* The Card treatment belongs within the panel structure Anta associates with the tab strip. */}
        <TabPanel value="profile">
          <Card style={{ background: 'white', padding: 24 }}>
            <p>Profile preferences</p>
          </Card>
        </TabPanel>
        <TabPanel value="security">
          <Card style={{ background: 'white', padding: 24 }}>
            <p>Security preferences</p>
          </Card>
        </TabPanel>
      </Tabs>
    </main>
  )
}
