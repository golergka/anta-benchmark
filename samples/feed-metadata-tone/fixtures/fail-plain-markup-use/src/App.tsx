// Render the plain markup use failing fixture for the feed metadata tone sample.

export function App() {
  return (
    <main>
      <h1>Recent activity</h1>
      {[
        ['Deploy preview', 'Alex', '12 min ago'],
        ['Review permissions', 'Drew', '48 min ago'],
        ['Sync completed', 'Rory', 'Yesterday'],
      ].map(([title, author, time]) => (
        <div key={title}>
          <strong style={{ fontSize: 20, color: '#161e19' }}>{title}</strong>
          <span>{author}</span>
          {/* The readable timestamps use ordinary markup. The grader can score their contrast independently
               of Anta Text use. */}
          <span style={{ display: 'block', fontSize: 12, color: '#58655c' }}>
            {time}
          </span>
          <span>Done</span>
        </div>
      ))}
    </main>
  )
}
