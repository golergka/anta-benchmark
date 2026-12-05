// Render the permanent failing fixture for the pausing undo toast sample.

import { useState } from 'react'
import { Toaster, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [ready, setReady] = useState(true)
  const [id, setId] = useState<string | null>(null)
  return (
    <main>
      <p>{ready ? 'Report ready' : 'Report archived'}</p>
      <Button
        label="Archive report"
        onClick={() => {
          setReady(false)
          // An infinite duration keeps the toast visible even after the timer should expire, with or without
          // prior focus.
          const next = Toaster.manager.add(
            (toastId) => (
              <span>
                Report archived{' '}
                <Button
                  label="Undo"
                  onClick={() => {
                    setReady(true)
                    Toaster.manager.dismiss(toastId)
                  }}
                />
              </span>
            ),
            { duration: Infinity },
          )
          setId(next)
        }}
      />
      <Toaster />
    </main>
  )
}
