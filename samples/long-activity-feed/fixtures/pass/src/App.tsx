// Render a filtered virtual activity log with a repeatable jump to an event.

import { useState } from 'react'
import { SelectFaceted } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import { VirtualScroll } from '@antadesign/virtual-scroll/bundle'

const events = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  team: index % 2 === 0 ? 'Alpha' : 'Beta',
}))
export function App() {
  const [filters, setFilters] = useState<Record<string, unknown>>({})
  const [jump, setJump] = useState(0)
  const rows = events.filter(
    (event) => !filters.team || event.team === filters.team,
  )
  const target = rows.findIndex((event) => event.id === 4001)
  return (
    <main>
      <h1>Activity log</h1>
      <SelectFaceted
        label="Filter events"
        facets={[
          {
            key: 'team',
            label: 'Team',
            kind: 'single',
            options: [
              { value: 'Alpha', label: 'Alpha' },
              { value: 'Beta', label: 'Beta' },
            ],
          },
        ]}
        value={filters}
        onValueChange={setFilters}
      />
      <p>{rows.length} events</p>
      <button onClick={() => setJump(jump + 1)}>Show event 4001</button>
      {/* The target index is computed after filtering, and each click supplies a new reveal key. */}
      <VirtualScroll
        items={rows}
        height={300}
        reveal={jump && target >= 0 ? { index: target, key: jump } : undefined}
        renderItem={(event) => (
          <div data-event-row>
            Event {event.id} — {event.team}
          </div>
        )}
      />
    </main>
  )
}
