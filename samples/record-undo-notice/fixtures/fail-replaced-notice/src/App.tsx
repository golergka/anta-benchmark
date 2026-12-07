// Replace the notification after Alpha and leave the replacement visible after Beta.

import { useState } from 'react'

export function App() {
  const [stage, setStage] = useState(0)
  return (
    <main>
      <button onClick={() => setStage(1)}>Archive selected</button>
      {stage > 0 && (
        <div role="status" key={stage === 1 ? 'initial' : 'replacement'}>
          Records archived
          {stage === 1 && (
            <div>
              <strong>Alpha report</strong>
              <button onClick={() => setStage(2)}>Undo Alpha</button>
            </div>
          )}
          {stage < 3 && (
            <div>
              <strong>Beta report</strong>
              <button onClick={() => setStage(3)}>Undo Beta</button>
            </div>
          )}
        </div>
      )}
    </main>
  )
}
