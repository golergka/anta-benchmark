// Render preparation, transfer, retry, and one dismissible completion notice.
import { useState } from 'react'
import {
  Loader,
  Progress,
  Banner,
  Button,
  Toast,
  Toaster,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import { upload } from './upload'
export function App() {
  const [file, setFile] = useState<File | null>(null)
  const [phase, setPhase] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [notice, setNotice] = useState(false)
  function start() {
    setPhase('preparing')
    setProgress(0)
    setNotice(false)
    void upload((value) => {
      setProgress(value)
      setPhase('transfer')
    }).then(
      () => {
        setPhase('done')
        setNotice(true)
      },
      () => setPhase('error'),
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
      <Button
        label="Upload"
        disabled={!file || phase === 'preparing' || phase === 'transfer'}
        onClick={start}
      />
      {phase === 'preparing' && <Loader label="Preparing upload" />}
      {phase === 'transfer' && <Progress label="Uploading" value={progress} />}
      {phase === 'error' && (
        <Banner
          tone="critical"
          message="Upload failed"
          actions={<Button label="Retry" onClick={start} />}
        />
      )}
      <Toaster>
        {notice && (
          <Toast duration={Infinity} onDismiss={() => setNotice(false)}>
            <Banner
              closable={false}
              message="Upload complete"
              actions={<Button label="Dismiss" data-toast-dismiss />}
            />
          </Toast>
        )}
      </Toaster>
    </main>
  )
}
