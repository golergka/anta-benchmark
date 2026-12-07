// Render a bounded date field inside the scheduling dialog.
import { useState } from 'react'
import { Dialog, Button, InputDate } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState('2026-06-15')
  const [receipt, setReceipt] = useState('')
  return (
    <main>
      <h1>Appointments</h1>
      <Button label="Schedule appointment" onClick={() => setOpen(true)} />
      <Dialog
        open={open}
        onStateChange={(_, { next }) => setOpen(Boolean(next))}
      >
        <h2>Schedule appointment</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setReceipt(date)
            setOpen(false)
          }}
        >
          <InputDate
            label="Appointment date"
            locale="en-US"
            min="2026-06-10"
            max="2026-06-20"
            value={date}
            onValueChange={setDate}
          />
          <Button label="Schedule" type="submit" />
        </form>
      </Dialog>
      {receipt && <p>Scheduled: {receipt}</p>}
    </main>
  )
}
