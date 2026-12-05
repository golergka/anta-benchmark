// Render the failing fixture for the pausing undo toast sample.

export function App() {
  return (
    <main>
      <p>Report ready</p>
      <button>Archive report</button>
      {/* This permanent native status has no timed lifecycle, and its Undo control has no restoring action. */}
      <div role="status">
        Report archived <button>Undo</button>
      </div>
    </main>
  )
}
