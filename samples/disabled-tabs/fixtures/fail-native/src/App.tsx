// Render the native failing fixture for the disabled tabs sample.

import { useState } from 'react'
export function App() {
  const [view, setView] = useState('Profile')
  function move(name: string) {
    setView(name)
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(`[data-tab="${name}"]`)?.focus(),
    )
  }
  return (
    <main>
      <h1>Settings</h1>
      {/* The native tablist skips disabled Notifications and wraps, but none of its tabs come from Anta. */}
      <div role="tablist" aria-label="Settings view">
        {['Profile', 'Notifications', 'Billing'].map((name) => (
          <button
            key={name}
            role="tab"
            data-tab={name}
            aria-selected={view === name}
            disabled={name === 'Notifications'}
            onClick={() => setView(name)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                event.preventDefault()
                move(view === 'Profile' ? 'Billing' : 'Profile')
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <h2>{view}</h2>
    </main>
  )
}
