// Render the release desk and preserve progress as the operator navigates.
import { useState, useRef } from 'react'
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
      <nav aria-label="Release progress">
        <ol>
          {['Prepare', 'Verify', 'Publish'].map((name) => (
            <li key={name}>
              <button
                disabled={
                  (name === 'Verify' && !prepared) ||
                  (name === 'Publish' && result !== 'passed')
                }
                aria-current={phase === name ? 'step' : undefined}
                onClick={() => setPhase(name)}
              >
                {name}
              </button>{' '}
              —{' '}
              {name === 'Prepare'
                ? prepared
                  ? 'Completed'
                  : 'Running'
                : name === 'Verify'
                  ? !prepared
                    ? 'Locked'
                    : result === 'failed'
                      ? 'Failed'
                      : result === 'passed'
                        ? 'Completed'
                        : 'Running'
                  : result !== 'passed'
                    ? 'Locked'
                    : published
                      ? 'Completed'
                      : 'Running'}
            </li>
          ))}
        </ol>
      </nav>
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
