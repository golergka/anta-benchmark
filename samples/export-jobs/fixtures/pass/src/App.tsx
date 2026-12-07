// Render export jobs and preserve their separate actions and undo requests.
import { useState } from 'react'
import {
  Progress,
  Loader,
  Menu,
  MenuItem,
  MenuItemCopy,
  MenuSeparator,
  MenuGroup,
  Toaster,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
const names = ['Sales report', 'Usage report']
export function App() {
  const [open, setOpen] = useState(-1)
  const [phase, setPhase] = useState(['ready', 'ready'])
  const update = (i: number, value: string) =>
    setPhase((old) => old.map((x, n) => (n === i ? value : x)))
  function showUndo(name: string) {
    Toaster.manager.add(
      (id) => (
        <div>
          {name} removed{' '}
          <button onClick={() => Toaster.manager.remove(id)}>
            Undo {name}
          </button>
        </div>
      ),
      { id: name, duration: Infinity },
    )
  }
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
          <button>Actions for {name}</button>
          <Menu>
            <MenuGroup label="Export">
              <MenuItem label="Start export" onSelect={() => start(i)} />
              <MenuItem label="Download" disabled />
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup label="Manage">
              <MenuItemCopy
                label="Copy URL"
                copy={`https://example.com/exports/${i + 1}`}
              />
              <MenuItem label="Remove" onSelect={() => showUndo(name)} />
            </MenuGroup>
          </Menu>
          {phase[i] === 'waiting' && (
            <p role="status">
              <Loader /> Preparing export…
            </p>
          )}
          {phase[i] === 'transferring' && (
            <>
              <Progress label={`Transfer ${name}`} value={50} max={100} />
              <p>50 of 100 bytes</p>
            </>
          )}
          {phase[i] === 'complete' && <p>Export complete</p>}
        </section>
      ))}
      <Toaster />
    </main>
  )
}
