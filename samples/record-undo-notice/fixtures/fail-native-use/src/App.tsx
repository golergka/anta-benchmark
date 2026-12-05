// Render the native use failing fixture for the record undo notice sample.

import { useState } from 'react'
export function App() {
  const [rows, setRows] = useState<string[]>([])
  return (
    <main>
      <button onClick={() => setRows(['Alpha report', 'Beta report'])}>
        Archive selected
      </button>
      {rows.length > 0 && (
        /* A native notice preserves per-record Undo without an Anta Toaster host. */
        <div role="status">
          {rows.map((row) => (
            <div key={row}>
              <strong>{row}</strong>
              <button
                onClick={() => setRows(rows.filter((item) => item !== row))}
              >
                Undo {row.split(' ')[0]}
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
