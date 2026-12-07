// Provide the existing list of projects to filter.
const projects = [
  { name: 'Atlas', status: 'Open', team: 'Alpha' },
  { name: 'Beacon', status: 'Open', team: 'Beta' },
  { name: 'Cedar', status: 'Closed', team: 'Alpha' },
]
export function App() {
  return (
    <main>
      <h1>Projects</h1>
      <ul>
        {projects.map((p) => (
          <li key={p.name}>
            {p.name} — {p.status} — {p.team}
          </li>
        ))}
      </ul>
    </main>
  )
}
