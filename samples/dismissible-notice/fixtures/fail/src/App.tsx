// Render the failing fixture for the dismissible notice sample.

import { useState } from 'react'

export function App() {
  const [closed, setClosed] = useState(false)
  return closed ? null : (
    <div role="status">
      <span>Example notice</span>
      {/* The native button hides the notice but never issues a close request from an Anta Banner. */}
      <button type="button" onClick={() => setClosed(true)}>
        Dismiss
      </button>
    </div>
  )
}
