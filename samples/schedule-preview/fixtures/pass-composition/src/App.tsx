// Render the composition fixture for the schedule preview sample.

import { useState } from 'react'
import { InputDate, InputTime } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [date, setDate] = useState('2026-12-01')
  const [time, setTime] = useState('09:30')
  return (
    <main>
      <InputDate label="Start date" value={date} onValueChange={setDate} />
      {/* InputTime's callback detail supplies the time value while the separate date and reset paths keep
           the preview current. */}
      <InputTime
        aria-label="Start time"
        hour12={false}
        value={time}
        onValueChange={(_, { value }) => setTime(value)}
      />
      <div aria-live="polite">
        <span>Preview</span>
        <p>
          {date} at {time}
        </p>
      </div>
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
