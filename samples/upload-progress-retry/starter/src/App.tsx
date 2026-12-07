// Provide a file picker and deterministic upload service for the task.
import { useState } from 'react'
import { upload } from './upload'
export function App() {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState('')
  function start() {
    setStatus('Uploading')
    void upload(() => {}).then(
      () => setStatus('Upload complete'),
      () => setStatus('Upload failed'),
    )
  }
  return (
    <main>
      <h1>File upload</h1>
      <input
        type="file"
        aria-label="Choose file"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      />
      <button disabled={!file} onClick={start}>
        Upload
      </button>
      <p role="status">{status}</p>
      {status === 'Upload failed' && <button onClick={start}>Retry</button>}
    </main>
  )
}
