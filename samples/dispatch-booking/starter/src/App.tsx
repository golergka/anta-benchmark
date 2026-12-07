// Render a dispatch booking form with independent shipment details.
import { useState } from 'react'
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
  const [search, setSearch] = useState('')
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
        onReset={() => {
          setData(initial)
          setSaved('')
          setSearch('')
        }}
      >
        <fieldset>
          <legend>Pickup day — June 2026</legend>
          <table aria-label="Pickup day">
            <tbody>
              {Array.from({ length: 5 }, (_, week) => (
                <tr key={week}>
                  {Array.from({ length: 7 }, (_, weekday) => {
                    const day = week * 7 + weekday + 1
                    const date = `2026-06-${String(day).padStart(2, '0')}`
                    return (
                      <td key={weekday}>
                        {day <= 30 && (
                          <button
                            type="button"
                            aria-pressed={data.pickup === date}
                            onClick={() => update('pickup', date)}
                          >
                            {day}
                          </button>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </fieldset>
        <label>
          Paperwork deadline{' '}
          <input
            type="date"
            value={data.deadline}
            onChange={(e) => update('deadline', e.target.value)}
          />
        </label>
        <label>
          Pickup time{' '}
          <input
            type="time"
            value={data.time}
            onChange={(e) => update('time', e.target.value)}
          />
        </label>
        <label>
          Destination{' '}
          <input
            list="destinations"
            value={data.destination}
            onChange={(e) => update('destination', e.target.value)}
          />
        </label>
        <datalist id="destinations">
          <option value="Rosario" />
          <option value="Mendoza" />
          <option value="Córdoba" />
        </datalist>
        <label>
          Search carriers{' '}
          <input value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label>
          Carrier{' '}
          <select
            value={data.carrier}
            onChange={(e) => update('carrier', e.target.value)}
          >
            {[
              ['north', 'North Freight'],
              ['south', 'South Cargo'],
              ['west', 'West Express'],
            ]
              .filter(([, label]) =>
                label.toLowerCase().includes(search.toLowerCase()),
              )
              .map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
          </select>
        </label>
        <fieldset>
          <legend>Delivery speed</legend>
          {['standard', 'express'].map((speed) => (
            <label key={speed}>
              <input
                type="radio"
                name="speed"
                checked={data.speed === speed}
                onChange={() => update('speed', speed)}
              />
              {speed}
            </label>
          ))}
        </fieldset>
        <label>
          Note{' '}
          <textarea
            value={data.note}
            onChange={(e) => update('note', e.target.value)}
          />
        </label>
        <button type="submit">Book dispatch</button>
        <button type="reset">Reset</button>
      </form>
      {saved && <output aria-label="Booking">{saved}</output>}
    </main>
  )
}
