// Announce a jump without revealing the event in the virtual list.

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
      {/* This feedback does not move the list to the matching event. */}
      {jump > 0 && target >= 0 && <p>Event 4001 — Alpha</p>}
      <VirtualScroll
        items={rows}
        height={300}
        renderItem={(event) => (
          <div data-event-row>
            Event {event.id} — {event.team}
          </div>
        )}
      />
    </main>
  )
}
