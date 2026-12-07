// Render export jobs and preserve their separate actions and undo requests.
import { useState } from 'react'
import { Progress } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
const names = ['Sales report', 'Usage report']
export function App() {
  const [open, setOpen] = useState(-1)
  const [phase, setPhase] = useState(['ready', 'ready'])
  const [removed, setRemoved] = useState<number[]>([])
  const update = (i: number, value: string) =>
    setPhase((old) => old.map((x, n) => (n === i ? value : x)))
  function start(i: number) {
    setOpen(-1)
    update(i, 'waiting')
    setTimeout(() => update(i, 'transferring'), 700)
    setTimeout(() => update(i, 'complete'), 2200)
  }
  return (
    <main>
      <h1>Export jobs</h1>
      {names.map((name, i) => (
        <section key={name} aria-label={name}>
          <h2>{name}</h2>
          <button
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            Actions for {name}
          </button>
          {open === i && (
            <div role="menu" aria-label={`Actions for ${name}`}>
              <div role="group" aria-label="Export">
                <button role="menuitem" onClick={() => start(i)}>
                  Start export
                </button>
                <button role="menuitem" disabled>
                  Download
                </button>
              </div>
              <hr role="separator" />
              <div role="group" aria-label="Manage">
                <button
                  role="menuitem"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `https://example.com/exports/${i + 1}`,
                    )
                    setOpen(-1)
                  }}
                >
                  Copy URL
                </button>
                <button
                  role="menuitem"
                  onClick={() => {
                    setRemoved((old) => [...old, i])
                    setOpen(-1)
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          )}
          {phase[i] === 'waiting' && <p role="status">Preparing export…</p>}
          {phase[i] === 'transferring' && (
            <>
              <Progress label={`Transfer ${name}`} value={50} max={100} />
              <p>50 of 100 bytes</p>
            </>
          )}
          {phase[i] === 'complete' && <p>Export complete</p>}
          {removed.includes(i) && (
            <p role="status">
              {name} removed{' '}
              <button
                onClick={() => setRemoved((old) => old.filter((x) => x !== i))}
              >
                Undo {name}
              </button>
            </p>
          )}
        </section>
      ))}
    </main>
  )
}
