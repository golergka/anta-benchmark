// Render the native select failing fixture for the select registration sample.

export function App() {
  return (
    <main>
      <label>
        Assignee
        {/* The native Select remains keyboard-operable without the Anta popup involved in this sample. */}
        <select defaultValue="alice">
          <option value="alice">Alice</option>
          <option value="bob">Bob</option>
          <option value="casey">Casey</option>
        </select>
      </label>
    </main>
  )
}
