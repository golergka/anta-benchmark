// Render the team's access settings and preserve each person's saved preferences.
import { useState, useRef, useEffect } from 'react'
const people = ['Jamie Doe', 'Robin Lee', 'Morgan Chen']
export function App() {
  const [selected, setSelected] = useState([true, false, true])
  const [saved, setSaved] = useState([true, false, true])
  const [draft, setDraft] = useState(saved)
  const [help, setHelp] = useState(-1)
  const all = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (all.current) all.current.indeterminate = selected[0] !== selected[1]
  }, [selected])
  const update = (list: boolean[], i: number, value: boolean) =>
    list.map((v, n) => (n === i ? value : v))
  return (
    <main>
      <h1>Workspace access</h1>
      <p>Manage access and activity emails for your team.</p>
      <label>
        <input
          ref={all}
          type="checkbox"
          aria-label="Select eligible people"
          checked={selected[0] && selected[1]}
          onChange={(e) =>
            setSelected([e.target.checked, e.target.checked, selected[2]])
          }
        />{' '}
        Select eligible people
      </label>
      {people.map((person, i) => (
        <section key={person} aria-label={person}>
          {i === 0 ? (
            <img
              alt="Jamie Doe"
              width="40"
              height="40"
              src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Crect width=%2240%22 height=%2240%22 fill=%22%23dbeafe%22/%3E%3Ccircle cx=%2220%22 cy=%2215%22 r=%228%22 fill=%22%239b694f%22/%3E%3Cpath d=%22M5 40c0-12 6-17 15-17s15 5 15 17%22 fill=%22%23475869%22/%3E%3C/svg%3E"
            />
          ) : (
            <span aria-label={person}>
              {person
                .split(' ')
                .map((x) => x[0])
                .join('')}
            </span>
          )}
          <h2>{person}</h2>
          <label>
            <input
              type="checkbox"
              aria-label={`Select ${person}`}
              checked={selected[i]}
              disabled={i === 2}
              onChange={(e) =>
                setSelected(update(selected, i, e.target.checked))
              }
            />{' '}
            Select
          </label>
          <label>
            <input
              type="checkbox"
              role="switch"
              aria-label={`Email activity for ${person}`}
              checked={draft[i]}
              onChange={(e) => setDraft(update(draft, i, e.target.checked))}
            />{' '}
            Email activity
          </label>
          <button onClick={() => setSaved(update(saved, i, draft[i]))}>
            Save {person}
          </button>
          <output>{saved[i] ? 'Email on' : 'Email off'}</output>
          <button
            aria-label={`Why ${person} access`}
            onFocus={() => setHelp(i)}
            onBlur={() => setHelp(-1)}
            onMouseEnter={() => setHelp(i)}
            onMouseLeave={() => setHelp(-1)}
          >
            ⓘ
          </button>
          {help === i && (
            <span role="tooltip">
              Access is managed by your workspace owner
            </span>
          )}
        </section>
      ))}
    </main>
  )
}
