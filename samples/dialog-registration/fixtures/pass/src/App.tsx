// Render the passing fixture for the dialog registration sample.

import { useState } from 'react'
import { Button, Dialog } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Button label="Delete draft" onClick={() => setOpen(true)} />
      {/* The registered Dialog directs initial focus to Cancel and returns focus to the trigger after
           Escape. */}
      <Dialog
        open={open}
        header="Delete this draft?"
        onStateChange={(_event, detail) => setOpen(detail.next)}
        footer={
          <>
            <button
              ref={(element) => element?.setAttribute('autofocus', '')}
              type="button"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <Button label="Delete draft" onClick={() => setOpen(false)} />
          </>
        }
      >
        <p>Deleting the draft cannot be undone.</p>
      </Dialog>
    </main>
  )
}
