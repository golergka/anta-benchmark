// Reopen file tabs while losing a closed file's content.

import { useState } from 'react'
import { Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const content = { 'main.sql': 'SELECT 1;', 'schema.yml': 'version: 1' }
const allFiles = Object.keys(content)

export function App() {
  const [files, setFiles] = useState(allFiles)
  const [active, setActive] = useState('main.sql')
  const [reopened, setReopened] = useState(new Set<string>())

  function close(file: string) {
    const next = files.filter((item) => item !== file)
    setFiles(next)
    if (active === file && next.length > 0) {
      setActive(next[Math.min(files.indexOf(file), next.length - 1)])
    }
  }

  function open(file: string) {
    if (!files.includes(file)) {
      setFiles([...files, file])
      setReopened(new Set([...reopened, file]))
    }
    setActive(file)
  }

  return (
    <main style={{ display: 'flex', gap: '1rem' }}>
      <aside aria-label="Files">
        {allFiles.map((file) => (
          <button key={file} onClick={() => open(file)}>
            Open {file}
          </button>
        ))}
      </aside>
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
        {/* The reopened tab exists, but its editor lost the original content. */}
        <p role="tabpanel">
          {reopened.has(active)
            ? 'New file'
            : content[active as keyof typeof content]}
        </p>
      </section>
    </main>
  )
}
