// Render the failing fixture for the stacked banner sample.

export function App() {
  return (
    /* This fixed-height native container clips overflow and prevents the scroll check. It also has no
        dismiss action. */
    <main style={{ height: 300, overflow: 'hidden' }}>
      <div style={{ height: 1000 }}>
        Import complete <button>View import</button>
      </div>
      <footer style={{ position: 'fixed', bottom: 0, zIndex: 2 }}>
        Action bar
      </footer>
    </main>
  )
}
