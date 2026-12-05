// Render the missing menu failing fixture for the menu registration sample.

export function App() {
  return (
    <main>
      {/* This action button renders no Anta Menu, leaving no keyboard menu to open. */}
      <button>Actions</button>
      <p role="status">No action selected</p>
    </main>
  )
}
