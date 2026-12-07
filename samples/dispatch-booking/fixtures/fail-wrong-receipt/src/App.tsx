// Keep controls working but report the wrong carrier ID in the receipt.
import { useState } from 'react'
import {
  Calendar,
  InputDate,
  InputTime,
  InputAutocomplete,
  Select,
  RadioGroup,
  Input,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
const initial = {
  pickup: '2026-06-10',
  deadline: '2026-06-12',
  time: '09:30',
  destination: '',
  carrier: 'north',
  speed: 'standard',
  note: '',
}
export function App() {
  const [data, setData] = useState(initial)
  const [saved, setSaved] = useState('')
  const update = (key: string, value: string) =>
    setData((old) => ({ ...old, [key]: value }))
  return (
    <main>
      <h1>Dispatch desk</h1>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(JSON.stringify(data))
        }}
        onReset={(event) => {
          event.preventDefault()
          setData(initial)
          setSaved('')
        }}
      >
        <div aria-label="Pickup day">
          <Calendar
            value={data.pickup}
            onStateChange={(_, { next }) => update('pickup', next ?? '')}
          />
        </div>
        <InputDate
          label="Paperwork deadline"
          value={data.deadline}
          onValueChange={(value) => update('deadline', value)}
        />
        <InputTime
          label="Pickup time"
          value={data.time}
          onValueChange={(_, { value }) => update('time', value ?? '')}
        />
        <InputAutocomplete
          label="Destination"
          suggestions={['Rosario', 'Mendoza', 'Córdoba']}
          value={data.destination}
          onValueChange={(value) => update('destination', value)}
        />
        <Select
          label="Carrier"
          filter
          value={data.carrier}
          options={[
            { value: 'north', label: 'North Freight' },
            { value: 'south', label: 'South Cargo' },
            { value: 'west', label: 'West Express' },
          ]}
          onValueChange={(value) => update('carrier', value ?? '')}
        />
        <RadioGroup
          label="Delivery speed"
          value={data.speed}
          options={[
            { value: 'standard', label: 'Standard', hint: '2–4 business days' },
            { value: 'express', label: 'Express', hint: 'Next business day' },
          ]}
          onStateChange={(_, { next }) => {
            if (next !== null) update('speed', next)
          }}
        />
        <Input
          label="Note"
          multiline
          value={data.note}
          onValueChange={(_, { value }) => update('note', value)}
        />
        <button type="submit">Book dispatch</button>
        <button type="reset">Reset</button>
      </form>
      {saved && (
        <section aria-label="Booking">
          <dl>
            {Object.entries(JSON.parse(saved)).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{key === 'carrier' ? 'north' : String(value) || '—'}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </main>
  )
}
