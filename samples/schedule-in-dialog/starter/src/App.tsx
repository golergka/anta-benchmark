// Provide the working scheduling dialog shell for the task.
import { useState } from 'react'
import { Dialog, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <h1>Appointments</h1>
      <Button label="Schedule appointment" onClick={() => setOpen(true)} />
      <Dialog
        open={open}
        onStateChange={(_, { next }) => setOpen(Boolean(next))}
      >
        <h2>Schedule appointment</h2>
        <p>Add scheduling controls here.</p>
      </Dialog>
    </main>
  )
}
