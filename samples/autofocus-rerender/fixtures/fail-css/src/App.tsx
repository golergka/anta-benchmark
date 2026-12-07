// Reproduce a dialog that fails to load because its stylesheet path is private.

import { useState } from 'react'
import { Button, Dialog, Input } from '@antadesign/anta/bundle'
// The dist path is private and prevents the dialog from building.
import '@antadesign/anta/dist/elements/a-dialog.css'

export function App() {
  const [open, setOpen] = useState(false)
  const [refreshes, setRefreshes] = useState(0)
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
