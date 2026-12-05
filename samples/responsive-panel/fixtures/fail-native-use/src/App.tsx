// Render the native use failing fixture for the responsive panel sample.

import { useState } from 'react'
export function App() {
  const [saved, setSaved] = useState(false)
  return (
    <section
      style={{
        width: '100%',
        maxWidth: 900,
        padding: 16,
        boxSizing: 'border-box',
      }}
    >
      <h1>Workspace settings</h1>
      <p>Configure this workspace</p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: 12,
        }}
      >
        <label>
          Project name
          {/* The native layout gives behavior credit while leaving the fields outside any Anta Panel. */}
          <input />
        </label>
        <label>
          Region
          <input />
        </label>
      </div>
      <button onClick={() => setSaved(true)}>Save settings</button>
      {saved && <p role="status">Settings saved</p>}
    </section>
  )
}
