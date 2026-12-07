// Exercise Anta tabs and reopen a closed file from the file explorer.

import { useState } from 'react'
import { Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const content = { 'main.sql': 'SELECT 1;', 'schema.yml': 'version: 1' }
const allFiles = Object.keys(content)

export function App() {
  const [files, setFiles] = useState(allFiles)
  const [active, setActive] = useState('main.sql')

  function close(file: string) {
    const next = files.filter((item) => item !== file)
    setFiles(next)
    if (active === file && next.length > 0) {
      setActive(next[Math.min(files.indexOf(file), next.length - 1)])
    }
  }

  return (
    <main style={{ display: 'flex', gap: '1rem' }}>
      {/* The visual file explorer can reopen a tab in the background. */}
      <section aria-label="File explorer">
        {allFiles.map((file) => (
          <button
            key={file}
            aria-label={`Open file ${file}`}
            onClick={() => setFiles([...new Set([...files, file])])}
          >
            {file}
          </button>
        ))}
      </section>
      <section aria-label="Editor">
        <Tabs
          label="Editor files"
          value={active}
          options={files.map((file) => ({ value: file, label: file }))}
          onStateChange={(_, { next }) => next && setActive(next)}
        />
        {/* Keep the close actions independent of the tab's selection control. */}
        {files.map((file) => (
          <button
            key={file}
            type="button"
            aria-label={`Close ${file}`}
            onClick={() => close(file)}
          >
            ×
          </button>
        ))}
        {files.length > 0 && (
          <p role="tabpanel">{content[active as keyof typeof content]}</p>
        )}
      </section>
    </main>
  )
}
