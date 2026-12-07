// Use library components while progress remains application-owned.
import { useState } from 'react'
import { Steps, Banner, Dialog, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [phase, setPhase] = useState('Prepare')
  const [prepared, setPrepared] = useState(false)
  const [result, setResult] = useState('pending')
  const [review, setReview] = useState(false)
  const [published, setPublished] = useState(false)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <main>
      <h1>Release desk</h1>
      <Steps
        label="Release progress"
        value={phase}
        onStateChange={(_, { next }) => next && setPhase(next)}
        options={[
          {
            value: 'Prepare',
            label: 'Prepare',
            state: prepared ? 'completed' : 'loading',
            hint: prepared ? 'Completed' : 'Running',
          },
          {
            value: 'Verify',
            label: 'Verify',
            state:
              result === 'failed'
                ? 'error'
                : result === 'passed'
                  ? 'completed'
                  : prepared
                    ? 'loading'
                    : 'incomplete',
            hint: !prepared
              ? 'Locked'
              : result === 'failed'
                ? 'Failed'
                : result === 'passed'
                  ? 'Completed'
                  : 'Running',
            disabled: !prepared,
          },
          {
            value: 'Publish',
            label: 'Publish',
            state: published
              ? 'completed'
              : result === 'passed'
                ? 'loading'
                : 'incomplete',
            hint:
              result !== 'passed'
                ? 'Locked'
                : published
                  ? 'Completed'
                  : 'Running',
            disabled: result !== 'passed',
          },
        ]}
      />
      <h2>{phase}</h2>
      {phase === 'Prepare' && (
        <button
          onClick={() => {
            setPrepared(true)
            setPhase('Verify')
          }}
        >
          Complete preparation
        </button>
      )}
      {phase === 'Verify' && (
        <>
          <button onClick={() => setResult('failed')}>Fail verification</button>
          <button
            onClick={() => {
              setResult('passed')
              setPhase('Publish')
            }}
          >
            Pass verification
          </button>
        </>
      )}
      {result === 'failed' && (
        <>
          <Banner
            tone="critical"
            message="Verification failed"
            actions={<Button label="Review" onClick={() => setReview(true)} />}
          />
          {review && <p>Review the verification issue before publishing.</p>}
        </>
      )}
      {phase === 'Publish' && (
        <Button label="Publish release" onClick={() => setOpen(true)} />
      )}
      <Dialog
        open={open}
        header="Confirm publication"
        onStateChange={(_, detail) => setOpen(detail.next)}
        footer={
          <>
            <Button label="Cancel" onClick={close} />
            <Button
              label="Confirm publication"
              onClick={() => {
                setPublished(true)
                close()
              }}
            />
          </>
        }
      >
        <p>Publish this release?</p>
      </Dialog>
      {published && <p role="status">Release published</p>}
    </main>
  )
}
