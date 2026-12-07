// Render preparation, transfer, retry, and one dismissible completion notice.
import { useState } from 'react'
import {
  Loader,
  Progress,
  Banner,
  Button,
  Toaster,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import { upload } from './upload'
export function App() {
  const [file, setFile] = useState<File | null>(null)
  const [phase, setPhase] = useState('idle')
  const [progress, setProgress] = useState(0)
  function start() {
    setPhase('preparing')
    setProgress(0)
    Toaster.manager.clear()
    void upload((value) => {
      setProgress(value)
      setPhase('transfer')
    }).then(
      () => {
        setPhase('done')
        // The Toaster store renders and dismisses the completion toast.
        Toaster.manager.add(
          (id) => (
            <Banner
              closable={false}
              message="Upload complete"
              actions={
                <Button
                  label="Dismiss"
                  onClick={() => Toaster.manager.dismiss(id)}
                />
              }
            />
          ),
          { id: 'upload-complete', duration: Infinity },
        )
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
      <Toaster />
    </main>
  )
}
