// Display the latest shift report, its service handoff, and the copy action.
import { useRef, useState } from 'react'
import { HandoffLog, shortNote } from './Shift'
import './handoff.css'

async function copyReport(region: HTMLElement) {
  const report = region.querySelector('[data-shift-brief]') as HTMLElement
  await navigator.clipboard.write([
    new ClipboardItem({
      'text/plain': new Blob([report.innerText], { type: 'text/plain' }),
      'text/html': new Blob([report.innerHTML], { type: 'text/html' }),
    }),
  ])
}

export function App() {
  const [revision, setRevision] = useState(0)
  const [reading, setReading] = useState(false)
  const [notice, setNotice] = useState('')
  const report = useRef<HTMLElement>(null)

  return (
    <main>
      <h1>Shift Handoff</h1>
      <article className="brief" aria-labelledby="handoff-heading" ref={report}>
        <header className="brief-heading">
          <h2 id="handoff-heading">Operations report</h2>
          <button type="button" onClick={() => setRevision(revision + 1)}>
            Refresh report
          </button>
        </header>
        <div
          className="brief-log"
          role="region"
          aria-label="Shift log"
          tabIndex={0}
        >
          <HandoffLog revision={revision} />
        </div>
        <footer className="brief-actions">
          <button
            type="button"
            onClick={async () => {
              if (!report.current) return
              await copyReport(report.current)
              setNotice('Handoff copied')
            }}
          >
            Copy handoff
          </button>
        </footer>
      </article>
      <article className="coverage" aria-labelledby="coverage-heading">
        <h2 id="coverage-heading">Overnight coverage</h2>
        <p className="shift-note" data-short={!reading}>
          {shortNote}
        </p>
        <button
          type="button"
          aria-expanded={reading}
          onClick={() => setReading(!reading)}
        >
          {reading ? 'Show less' : 'Show more'}
        </button>
        <div className="service-line">
          <details>
            <summary>Billing service</summary>
            <p>On call until 08:00</p>
          </details>
          <button
            type="button"
            onClick={() => setNotice('Billing owner paged')}
          >
            Page owner
          </button>
        </div>
        <div role="status">{notice}</div>
      </article>
    </main>
  )
}
