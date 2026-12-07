// Show a behaviorally correct alternative with separate Select controls.
import '@antadesign/anta/bundle.css'
import '@antadesign/anta/bundle'
import { Button, Select, Tag } from '@antadesign/anta'
import { useMemo, useState } from 'react'
import './App.css'

const projects = [
  { name: 'Atlas', status: 'Open', team: 'Alpha' },
  { name: 'Beacon', status: 'Open', team: 'Beta' },
  { name: 'Cedar', status: 'Closed', team: 'Alpha' },
]

const statusOptions = [
  { value: 'Open', label: 'Open' },
  { value: 'Closed', label: 'Closed' },
]

const teamOptions = [
  { value: 'Alpha', label: 'Alpha' },
  { value: 'Beta', label: 'Beta' },
]

export function App() {
  const [status, setStatus] = useState<string | null>(null)
  const [teams, setTeams] = useState<string[]>([])

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const matchesStatus = status === null || project.status === status
        const matchesTeam = teams.length === 0 || teams.includes(project.team)
        return matchesStatus && matchesTeam
      }),
    [status, teams],
  )

  return (
    <main className="page-shell">
      <section className="content" aria-labelledby="page-title">
        <header className="page-header">
          <div>
            <p className="eyebrow">Workspace</p>
            <h1 id="page-title">Projects</h1>
            <p className="subtitle">Track active work across your teams.</p>
          </div>
        </header>

        <div className="filter-panel" aria-label="Project filters">
          <div className="filter-controls">
            <Select
              label="Status"
              icon="circle-dot"
              options={statusOptions}
              value={status}
              placeholder="All statuses"
              onValueChange={setStatus}
            />
            <Select
              label="Team"
              icon="circle-user"
              options={teamOptions}
              selection="multiple"
              value={teams}
              placeholder="All teams"
              onValueChange={setTeams}
            />
          </div>
          {(status !== null || teams.length > 0) && (
            <div className="active-filters" aria-label="Active filters">
              {status !== null && (
                <Tag label={`Status: ${status}`} tone="brand">
                  {/* Removal works. The separate Select controls fail the faceted editor check. */}
                  <Button
                    native
                    icon="x"
                    size="small"
                    priority="quaternary"
                    paddingless
                    onClick={() => setStatus(null)}
                    aria-label={`Remove status filter: ${status}`}
                  />
                </Tag>
              )}
              {teams.map((team) => (
                <Tag key={team} label={`Team: ${team}`} tone="info">
                  <Button
                    native
                    icon="x"
                    size="small"
                    priority="quaternary"
                    paddingless
                    onClick={() =>
                      setTeams((selected) =>
                        selected.filter((value) => value !== team),
                      )
                    }
                    aria-label={`Remove team filter: ${team}`}
                  />
                </Tag>
              ))}
            </div>
          )}
        </div>

        <div className="results-heading">
          <h2>All projects</h2>
          <span>
            {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'result' : 'results'}
          </span>
        </div>
        <ul className="project-list">
          {filteredProjects.map((project) => (
            <li className="project-row" key={project.name}>
              <div>
                <strong>{project.name}</strong>
                <span>{project.team}</span>
              </div>
              <span className={`status status-${project.status.toLowerCase()}`}>
                {project.status}
              </span>
            </li>
          ))}
        </ul>
        {filteredProjects.length === 0 && (
          <p className="empty-state">No projects match these filters.</p>
        )}
      </section>
    </main>
  )
}
