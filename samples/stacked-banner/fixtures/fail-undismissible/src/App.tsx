// Render the undismissible failing fixture for the stacked banner sample.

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
        /* The native notice action works above the fixed bar, but the missing Dismiss control leaves the
            notice visible. */
        <section style={{ position: 'fixed', bottom: 60, background: 'white' }}>
          <span>Import complete</span>
          <button>View import</button>
        </section>
      )}
    </main>
  )
}
