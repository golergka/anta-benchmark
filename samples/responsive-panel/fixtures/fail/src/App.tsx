// Render the failing fixture for the responsive panel sample.

export function App() {
  return (
    <main style={{ width: 480 }}>
      <div>
        <h1>Workspace settings</h1>
        <p>Configure this workspace</p>
        {/* The fixed-width native row overflows the narrow panel. Its Save button also leaves the
             preexisting confirmation unchanged. */}
        <div style={{ display: 'flex', width: 700 }}>
          <label>
            Project name
            <input />
          </label>
          <label>
            Region
            <input />
          </label>
        </div>
        <button>Save settings</button>
        <p>Settings saved</p>
      </div>
    </main>
  )
}
