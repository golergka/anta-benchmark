// Exercise the prompt variant for the two views sample.

import { useState } from 'react'
import { Tabs, TabPanel } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [view, setView] = useState(
    localStorage.getItem('workspace-view') ?? 'a',
  )
  return (
    /* Anta Tabs supplies selected semantics and keyboard focus for the same controls that switch the visible
        view. */
    <Tabs
      priority="tertiary"
      value={view}
      onStateChange={(_, { next }) => {
        if (next) {
          setView(next)
          localStorage.setItem('workspace-view', next)
        }
      }}
      options={[
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B' },
      ]}
    >
      <TabPanel value="a">One</TabPanel>
      <TabPanel value="b">Two</TabPanel>
    </Tabs>
  )
}
