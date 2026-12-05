// Render the passing fixture for the two views sample.

import { Tabs, TabPanel } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  return (
    /* Anta Tabs supplies selected semantics and keyboard focus for the same controls that switch the visible
        view. */
    <Tabs
      priority="tertiary"
      defaultValue="a"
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
