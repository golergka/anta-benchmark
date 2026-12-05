// Render the passing fixture for the stacked banner sample.

import { useState } from 'react'
import { Banner, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [o, setO] = useState(false)
  return (
    <main>
      <div style={{ position: 'fixed', bottom: 60, left: 0, zIndex: 3 }}>
        {/* The positioned Banner stays above the action bar and accepts the action before and after page
             scroll. */}
        <Banner
          message="Import complete"
          actions={<Button label="View import" onClick={() => setO(true)} />}
        />
      </div>
      <div style={{ height: 1200 }}>Import history</div>
      <footer style={{ position: 'fixed', bottom: 0, zIndex: 1 }}>
        Action bar
      </footer>
      {o && <p>Import opened</p>}
    </main>
  )
}
