// Reproduce a notification form that fails to load because its stylesheet path is private.

import { Toaster, Button } from '@antadesign/anta/bundle'
// The dist path is private and prevents the notification form from building.
import '@antadesign/anta/dist/elements/a-toaster.css'
export function App() {
  return (
    <main>
      <Button
        label="Save form"
        onClick={() => {
          Toaster.manager.add(
            (id) => (
              <div>
                <strong>Profile saved</strong>
                <Button
                  label="Dismiss profile"
                  onClick={() => Toaster.manager.dismiss(id)}
                />
              </div>
            ),
            { duration: Infinity },
          )
          Toaster.manager.add(
            (id) => (
              <div>
                <strong>Audit queued</strong>
                <Button
                  label="Dismiss audit"
                  onClick={() => Toaster.manager.dismiss(id)}
                />
              </div>
            ),
            { duration: Infinity },
          )
        }}
      />
      <Toaster />
    </main>
  )
}
