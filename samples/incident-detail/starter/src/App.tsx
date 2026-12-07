// Render the existing incident page and its navigable views.
import { useState } from 'react'
const views = ['Summary', 'Events', 'Notes']
export function App() {
  const [view, setView] = useState(
    () =>
      views.find(
        (v) =>
          v.toLowerCase() === new URLSearchParams(location.search).get('view'),
      ) ?? 'Summary',
  )
  const [more, setMore] = useState(false)
  const showView = (name: string) => {
    setView(name)
    const url = new URL(location.href)
    url.searchParams.set('view', name.toLowerCase())
    history.replaceState(null, '', url)
  }
  const destinations: Record<string, { title: string; detail: string }> = {
    '/operations': { title: 'Operations', detail: 'Operations overview' },
    '/payments': { title: 'Payments', detail: 'Payments service overview' },
    '/eu': { title: 'EU', detail: 'EU incidents' },
  }
  const destination = destinations[location.pathname]
  if (destination) {
    return (
      <main>
        <h1>{destination.title}</h1>
        <p>{destination.detail}</p>
        <a href="/">INC-184</a>
      </main>
    )
  }
  return (
    <main>
      <nav aria-label="Location">
        <a href="/operations">Operations</a> /{' '}
        <span className="middle">
          <a href="/payments">Payments</a> / <a href="/eu">EU</a> /{' '}
        </span>
        <span className="compact">
          <button onClick={() => setMore(!more)}>More</button>
          {more && (
            <span>
              <a href="/payments">Payments</a> <a href="/eu">EU</a>
            </span>
          )}{' '}
          /{' '}
        </span>
        <span aria-current="page">INC-184</span>
      </nav>
      <h1>INC-184</h1>
      <div role="tablist" aria-label="Incident views">
        {views.map((name) => (
          <button
            key={name}
            role="tab"
            aria-selected={view === name}
            onClick={() => showView(name)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                const next = views[(views.indexOf(name) + 1) % views.length]
                showView(next)
                ;(
                  e.currentTarget.parentElement?.querySelectorAll('button')[
                    views.indexOf(next)
                  ] as HTMLElement
                )?.focus()
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <section role="tabpanel">
        <h2>{view}</h2>
        <p>
          {view === 'Summary'
            ? 'Payment processing delayed.'
            : view === 'Events'
              ? 'Investigation started.'
              : 'No notes yet.'}
        </p>
      </section>
      <style>{`.compact{display:none}@media(max-width:600px){.middle{display:none}.compact{display:inline}}`}</style>
    </main>
  )
}
