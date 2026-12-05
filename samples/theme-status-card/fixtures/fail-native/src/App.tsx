// Render the native failing fixture for the theme status card sample.

import { useState } from 'react'
export function App() {
  const [d, setD] = useState(false)
  return (
    <main>
      <button onClick={() => setD(!d)}>{d ? 'Light mode' : 'Dark mode'}</button>
      <div
        style={{
          background: d ? '#222' : '#fff',
          color: d ? '#fff' : '#111',
          padding: 20,
        }}
      >
        <h2>Production</h2>
        {/* The native card and badge sustain contrast across themes but miss Anta Card and Tag use. */}
        <p style={{ color: d ? '#8fda9d' : '#176b2a' }}>Healthy</p>
      </div>
    </main>
  )
}
