// Render the failing fixture for the record undo notice sample.

import { Button, Toaster } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  function archive() {
    Toaster.manager.add(
      (id) => (
        <div>
          <strong>Alpha report</strong>
          {/* Dismissing the entry on the first Undo also removes the other record and its control. */}
          <Button
            label="Undo Alpha"
            onClick={() => Toaster.manager.dismiss(id)}
          />
          <strong>Beta report</strong>
          <Button
            label="Undo Beta"
            onClick={() => Toaster.manager.dismiss(id)}
          />
        </div>
      ),
      { duration: Infinity },
    )
  }

  return (
    <main>
      <Button label="Archive selected" onClick={archive} />
      <Toaster />
    </main>
  )
}
