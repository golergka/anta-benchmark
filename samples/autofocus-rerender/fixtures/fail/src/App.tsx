// Render the failing fixture for the autofocus rerender sample.

import { useLayoutEffect, useState } from 'react'
import { Button, Dialog, Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)
  const [refreshes, setRefreshes] = useState(0)
  // This effect focuses Name again after Refresh, stealing focus from the activated button.
  useLayoutEffect(() => {
    if (open && refreshes > 0)
      document.querySelector<HTMLElement>('a-input')?.focus()
  }, [open, refreshes])
  return (
    <main>
      <Button label="Edit" onClick={() => setOpen(true)} />
      <Dialog
        header="Edit name"
        open={open}
        onStateChange={(_event, detail) => setOpen(detail.next)}
      >
        <Input label="Name" autoFocus />
        <Button
          label="Refresh"
          onClick={() => setRefreshes((count) => count + 1)}
        />
        <p role="status">{refreshes ? `Refreshed ${refreshes}` : 'Ready'}</p>
      </Dialog>
    </main>
  )
}
