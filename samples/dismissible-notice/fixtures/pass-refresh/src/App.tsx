// Refresh the dashboard by remounting its dismissible Anta notice.

import { useState } from 'react'
import { Banner } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [generation, setGeneration] = useState(0)
  return (
    <main>
      <header>
        <h1>System overview</h1>
        <button onClick={() => setGeneration((n) => n + 1)}>Refresh</button>
      </header>
      <Banner key={generation} message="Example notice" />
    </main>
  )
}
