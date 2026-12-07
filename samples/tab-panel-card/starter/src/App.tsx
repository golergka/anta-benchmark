// Render the existing Account app and its controls.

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
        <TabPanel value="profile">
          <p>Profile preferences</p>
        </TabPanel>
        <TabPanel value="security">
          <p>Security preferences</p>
        </TabPanel>
      </Tabs>
    </main>
  )
}
