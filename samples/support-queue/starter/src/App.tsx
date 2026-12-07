// Render the support queue with working, native filter controls.
import { useState } from 'react'
const people = ['Maya', 'Owen']
const rows = [
  {
    subject: 'Payment delayed',
    status: 'Open',
    owner: 'Maya',
    received: '2026-06-10',
  },
  {
    subject: 'Login issue',
    status: 'Open',
    owner: 'Owen',
    received: '2026-06-12',
  },
  {
    subject: 'Payment resolved',
    status: 'Resolved',
    owner: 'Maya',
    received: '2026-06-15',
  },
]
export function App() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [owners, setOwners] = useState<string[]>([])
  const [subject, setSubject] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const shown = rows.filter(
    (row) =>
      (!status || row.status === status) &&
      (!owners.length || owners.includes(row.owner)) &&
      row.subject.toLowerCase().includes(subject.toLowerCase()) &&
      (!from || row.received >= from) &&
      (!to || row.received <= to),
  )
  const matches = (value: string) =>
    value.toLowerCase().includes(query.toLowerCase())
  return (
    <main>
      <h1>Support queue</h1>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        Narrow results
      </button>
      {open && (
        <div>
          <label>
            Search choices{' '}
            <input value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <fieldset>
            <legend>Status</legend>
            {['Open', 'Resolved'].filter(matches).map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="status"
                  checked={status === item}
                  onChange={() => setStatus(item)}
                />
                {item}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Owner</legend>
            {people.filter(matches).map((item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={owners.includes(item)}
                  onChange={() =>
                    setOwners(
                      owners.includes(item)
                        ? owners.filter((x) => x !== item)
                        : [...owners, item],
                    )
                  }
                />
                {item}
              </label>
            ))}
          </fieldset>
          <label>
            Words in subject{' '}
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </label>
          <fieldset>
            <legend>Received</legend>
            <label>
              From{' '}
              <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </label>
            <label>
              To{' '}
              <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </label>
          </fieldset>
        </div>
      )}
      <div aria-label="Active filters">
        {status && (
          <span>
            Status: {status}{' '}
            <button
              onClick={() => setStatus('')}
              aria-label={`Remove Status: ${status}`}
            >
              ×
            </button>
          </span>
        )}
        {owners.map((owner) => (
          <span key={owner}>
            Owner: {owner}{' '}
            <button
              onClick={() => setOwners(owners.filter((x) => x !== owner))}
              aria-label={`Remove Owner: ${owner}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <p>{shown.length} results</p>
      <ul>
        {shown.map((row) => (
          <li key={row.subject}>
            {row.subject} — {row.owner} — {row.received}
          </li>
        ))}
      </ul>
    </main>
  )
}
