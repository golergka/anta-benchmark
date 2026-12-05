// Render the failing fixture for the queued notifications sample.

import { useState } from 'react'
import '@antadesign/anta/bundle.css'
export function App() {
  // One shared visibility flag removes both native notices when the first is dismissed.
  const [show, setShow] = useState(false)
  return (
    <main>
      <button onClick={() => setShow(true)}>Save form</button>
      {show && (
        <div role="status">
          <strong>Profile saved</strong>
          <strong>Audit queued</strong>
          <button onClick={() => setShow(false)}>Dismiss profile</button>
          <button onClick={() => setShow(false)}>Dismiss audit</button>
        </div>
      )}
    </main>
  )
}
