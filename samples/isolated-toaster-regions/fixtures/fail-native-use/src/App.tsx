// Render the native use failing fixture for the isolated toaster regions sample.

import { useState } from 'react'
export function App() {
  const [saved, setSaved] = useState(false)
  return (
    <main>
      <section aria-label="Activity">
        {/* The custom notification regions are independent but do not use the registered Anta Toaster hosts. */}
        <div role="status">Activity synced</div>
      </section>
      <section aria-label="Settings">
        <button onClick={() => setSaved(true)}>Save settings</button>
        <div role="status">
          {saved && (
            <>
              <span>Settings saved</span>
              <button onClick={() => setSaved(false)}>Dismiss</button>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
