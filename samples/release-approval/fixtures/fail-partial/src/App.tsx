// Render the release desk and preserve progress as the operator navigates.
import { useState, useRef } from 'react'
import { Steps } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [phase, setPhase] = useState('Prepare')
  const [prepared, setPrepared] = useState(false)
  const [result, setResult] = useState('pending')
  const [review, setReview] = useState(false)
  const [published, setPublished] = useState(false)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    setTimeout(() => trigger.current?.focus(), 0)
  }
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
        <section aria-label="Verification issue">
          <p>Verification failed</p>
          <button onClick={() => setReview(true)}>Review</button>
          {review && <p>Review the verification issue before publishing.</p>}
        </section>
      )}
      {phase === 'Publish' && (
        <button ref={trigger} onClick={() => setOpen(true)}>
          Publish release
        </button>
      )}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm publication"
          onKeyDown={(event) => {
            if (event.key === 'Escape') close()
          }}
        >
          <p>Publish this release?</p>
          <button autoFocus onClick={close}>
            Cancel
          </button>
          <button
            onClick={() => {
              setPublished(true)
              close()
            }}
          >
            Confirm publication
          </button>
        </div>
      )}
      {published && <p role="status">Release published</p>}
    </main>
  )
}
