// Show a date picker that lacks the required scheduling action.
// Provide the working scheduling dialog shell for the task.
import { useState } from 'react'
import { Dialog, Button, InputDate } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState('2026-06-15')
  return (
    <main>
      <h1>Appointments</h1>
      <Button label="Schedule appointment" onClick={() => setOpen(true)} />
      <Dialog
        header="Schedule appointment"
        open={open}
        onStateChange={(_, { next }) => setOpen(Boolean(next))}
      >
        <InputDate
          label="Date"
          locale="en-CA"
          value={date}
          min="2026-06-10"
          max="2026-06-20"
          onValueChange={(value) => setDate(value)}
        />
        <p>Scheduled for {date}</p>
      </Dialog>
    </main>
  )
}
