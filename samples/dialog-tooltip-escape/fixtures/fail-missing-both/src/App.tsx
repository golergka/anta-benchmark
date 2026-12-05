// Render the missing both failing fixture for the dialog tooltip escape sample.

export function App() {
  return (
    <main>
      {/* This plain settings action renders neither an Anta Dialog nor an Anta Tooltip for Help. */}
      <button>Open settings</button>
      <button>Help</button>
      <span>More information</span>
    </main>
  )
}
