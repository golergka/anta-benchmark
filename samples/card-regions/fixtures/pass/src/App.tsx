// Render the passing fixture for the card regions sample.

import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    /* Separate header and subtitle props place the visible texts in the Card title area. */
    <Card
      header={<h2 style={{ margin: 0 }}>Request volume</h2>}
      subtitle="Requests per second"
    >
      <p style={{ margin: 0 }}>3.56k</p>
    </Card>
  )
}
