// Render the failing fixture for the theme warning banner sample.

import { useState } from 'react'
import { Banner, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import './style.css'
export function App() {
  const [dark, setDark] = useState(false)
  return (
    <main className={dark ? 'dark' : ''}>
      <Button label="Switch to dark theme" onClick={() => setDark(!dark)} />
      <div className="surface">
        {/* The warning remains visible, but its colors lose contrast against the opposite theme. */}
        <Banner
          className="warning"
          message="Subscription expires soon"
          actions={<button className="renew">Renew plan</button>}
        />
        <p>Renew before Friday to keep access.</p>
      </div>
    </main>
  )
}
