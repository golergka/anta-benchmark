// Place each record in a separate status under one shared live announcer.

import { useState } from 'react'
export function App() {
  const [rows, setRows] = useState<string[]>([])
  return (
    <main>
      <button onClick={() => setRows(['Alpha report', 'Beta report'])}>
        Archive selected
      </button>
      {rows.length > 0 && (
        /* The two status entries are separate notifications. */
        <div aria-live="polite">
          {rows.map((row) => (
            <div key={row} role="status">
              <strong>{row}</strong>
              <button
                onClick={() => setRows(rows.filter((item) => item !== row))}
              >
                Undo
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
