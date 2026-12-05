// Render the native alternative failing fixture for the stacked banner sample.

import { useState } from 'react'
export function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <div style={{ height: 1600 }}>Import history</div>
      <footer
        style={{
          position: 'fixed',
          bottom: 0,
          height: 50,
          background: 'white',
          width: '100%',
        }}
      >
        Action bar
      </footer>
      {open && (
        <section style={{ position: 'fixed', bottom: 60, background: 'white' }}>
          <span>Import complete</span>
          {/* Layout and native actions handle scrolling and dismissal without putting the notice in an Anta
               Banner. */}
          <button>View import</button>
          <button onClick={() => setOpen(false)}>Dismiss</button>
        </section>
      )}
    </main>
  )
}
