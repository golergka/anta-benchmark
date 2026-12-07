// Render a seed activity log for the filtering and navigation task.

export const events = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  team: index % 2 === 0 ? 'Alpha' : 'Beta',
}))

export function App() {
  return (
    <main>
      <h1>Activity log</h1>
      <p>{events.length} events</p>
      <div style={{ height: 300, overflow: 'auto' }}>
        {events.map((event) => (
          <div key={event.id}>
            Event {event.id} — {event.team}
          </div>
        ))}
      </div>
    </main>
  )
}
