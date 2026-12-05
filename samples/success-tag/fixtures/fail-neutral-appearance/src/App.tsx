// Render the neutral appearance failing fixture for the success tag sample.

import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <div style={{ background: 'green' }}>
      {/* The named success tone passes Anta use, but style overrides leave the badge visually neutral. */}
      <Tag tone="success" label="Passed" style={{ filter: 'grayscale(1)' }} />
    </div>
  )
}
