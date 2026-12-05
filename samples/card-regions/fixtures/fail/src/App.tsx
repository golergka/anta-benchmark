// Render the failing fixture for the card regions sample.

import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    /* The two text rows are visually correct but exist only in the Card body. */
    <Card size="small">
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={{ display: 'grid', gap: 4 }}>
          <b>Request volume</b>
          <small>Requests per second</small>
        </div>
        <p style={{ margin: 0 }}>3.56k</p>
      </div>
    </Card>
  )
}
