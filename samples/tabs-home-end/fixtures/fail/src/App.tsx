// Render the failing fixture for the tabs home end sample.

import { useState } from 'react'
// Unregistered tabs cannot move focus and selection to the first or last tab.
import { TabPanel, Tabs } from '@antadesign/anta'
import '@antadesign/anta/bundle.css'

const views = [
  { value: 'inbox', label: 'Inbox' },
  { value: 'mentions', label: 'Mentions' },
  { value: 'saved', label: 'Saved' },
]

export function App() {
  const [view, setView] = useState('inbox')
  return (
    <main>
      <Tabs
        label="Messages"
        value={view}
        options={views}
        onStateChange={(_event, { next }) => {
          if (next) setView(next)
        }}
      >
        <TabPanel value="inbox">Inbox messages</TabPanel>
        <TabPanel value="mentions">Recent mentions</TabPanel>
        <TabPanel value="saved">Saved messages</TabPanel>
      </Tabs>
    </main>
  )
}
