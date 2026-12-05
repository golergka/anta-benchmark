// Render the crash failing fixture for the schedule preview sample.

import { useState } from 'react'
import { InputDate, InputTime } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [date, setDate] = useState('2026-12-01')
  const [time, setTime] = useState('09:30')
  return (
    <main>
      <InputDate label="Start date" value={date} onValueChange={setDate} />
      {/* Feeding the event object back into InputTime makes the formatter call trim on a non-string. */}
      <InputTime
        label="Start time"
        hour12={false}
        value={time}
        onValueChange={setTime}
      />
      <section aria-label="Preview">
        {date} at {String(time)}
      </section>
      <button
        type="button"
        onClick={() => {
          setDate('2026-12-01')
          setTime('09:30')
        }}
      >
        Reset schedule
      </button>
    </main>
  )
}
