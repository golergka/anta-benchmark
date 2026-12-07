// Render the team's access settings and preserve each person's saved preferences.
import { useState, useRef, useEffect } from 'react'
import {
  Avatar,
  Checkbox,
  Switch,
  Tooltip,
  Icon,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
const people = ['Jamie Doe', 'Robin Lee', 'Morgan Chen']
const initialsGenerator = {
  headRadiusTop: { mode: 'off' },
  headRadiusBottom: { mode: 'off' },
  bodyBorderRadius: { mode: 'off' },
} as const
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
      <Checkbox
        label="Select eligible people"
        checked={
          selected[0] !== selected[1]
            ? 'indeterminate'
            : selected[0] && selected[1]
        }
        onStateChange={(_, { next }) =>
          setSelected([next === true, next === true, selected[2]])
        }
      />
      {people.map((person, i) => (
        <section key={person} aria-label={person}>
          {i === 0 ? (
            <Avatar
              name={person}
              size="small"
              round
              src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Crect width=%2240%22 height=%2240%22 fill=%22%23dbeafe%22/%3E%3Ccircle cx=%2220%22 cy=%2215%22 r=%228%22 fill=%22%239b694f%22/%3E%3Cpath d=%22M5 40c0-12 6-17 15-17s15 5 15 17%22 fill=%22%23475869%22/%3E%3C/svg%3E"
            />
          ) : (
            // Disable the generator's figure shapes so Avatar shows the person's initials.
            <Avatar
              name={person}
              size="small"
              round
              generator={initialsGenerator}
            />
          )}
          <h2>{person}</h2>
          <Checkbox
            label={`Select ${person}`}
            checked={selected[i]}
            disabled={i === 2}
            onStateChange={(_, { next }) =>
              setSelected(update(selected, i, next === true))
            }
          />
          <Switch
            label={`Email activity for ${person}`}
            checked={draft[i]}
            onStateChange={(_, { next }) => setDraft(update(draft, i, next))}
          />
          <button onClick={() => setSaved(update(saved, i, draft[i]))}>
            Save {person}
          </button>
          <output>{saved[i] ? 'Email on' : 'Email off'}</output>
          <button aria-label={`Why ${person} access`}>
            <Icon shape="info" />
            <Tooltip delay={50}>
              <span>Access is managed by your workspace owner</span>
            </Tooltip>
          </button>
        </section>
      ))}
    </main>
  )
}
