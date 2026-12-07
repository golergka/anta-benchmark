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

  function close(file: string, next: string | null) {
    setFiles(files.filter((item) => item !== file))
    if (active === file && next) setActive(next)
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
          options={files.map((file) => ({
            value: file,
            label: file,
            closeLabel: `Close ${file}`,
          }))}
          onActivate={setActive}
          onClose={close}
        />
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
