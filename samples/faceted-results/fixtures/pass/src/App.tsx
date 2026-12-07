// Render project results with controlled single and multiple facets.
import { useState } from 'react'
import { SelectFaceted, Tag, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
const projects = [
  { name: 'Atlas', status: 'open', team: 'alpha' },
  { name: 'Beacon', status: 'open', team: 'beta' },
  { name: 'Cedar', status: 'closed', team: 'alpha' },
]
const facets = [
  {
    key: 'status',
    label: 'Status',
    kind: 'single' as const,
    options: [
      { value: 'open', label: 'Open' },
      { value: 'closed', label: 'Closed' },
    ],
  },
  {
    key: 'team',
    label: 'Team',
    kind: 'multiple' as const,
    options: [
      { value: 'alpha', label: 'Alpha' },
      { value: 'beta', label: 'Beta' },
    ],
  },
]
export function App() {
  const [filters, setFilters] = useState<Record<string, unknown>>({})
  const teams = (filters.team ?? []) as string[]
  const results = projects.filter(
    (p) =>
      (!filters.status || p.status === filters.status) &&
      (!teams.length || teams.includes(p.team)),
  )
  function remove(key: string, value: string) {
    setFilters((old) => {
      const next = { ...old }
      if (key === 'team') {
        const remaining = ((old.team ?? []) as string[]).filter(
          (v) => v !== value,
        )
        if (remaining.length) next.team = remaining
        else delete next.team
      } else delete next[key]
      return next
    })
  }
  return (
    <main>
      <h1>Projects</h1>
      <SelectFaceted
        label="Filter projects"
        facets={facets}
        value={filters}
        onValueChange={setFilters}
      />
      <div>
        {typeof filters.status === 'string' && (
          <Tag>
            <span>Status: {filters.status}</span>
            <Button
              label={`Remove Status: ${filters.status}`}
              onClick={() => remove('status', String(filters.status))}
            />
          </Tag>
        )}
        {teams.map((team) => (
          <Tag key={team}>
            <span>Team: {team}</span>
            <Button
              label={`Remove Team: ${team}`}
              onClick={() => remove('team', team)}
            />
          </Tag>
        ))}
      </div>
      <p>{results.length} matching projects</p>
      <ul>
        {results.map((p) => (
          <li key={p.name}>
            {p.name} — {p.status} — {p.team}
          </li>
        ))}
      </ul>
    </main>
  )
}
