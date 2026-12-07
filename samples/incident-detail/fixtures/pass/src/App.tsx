// Render a complete Anta implementation of the incident page.
import { useState } from 'react'
import { Breadcrumbs, Tabs, TabPanel, Title } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
const views = ['Summary', 'Events', 'Notes']
export function App() {
  const [view, setView] = useState(
    () =>
      views.find(
        (v) =>
          v.toLowerCase() === new URLSearchParams(location.search).get('view'),
      ) ?? 'Summary',
  )
  const [narrow, setNarrow] = useState(
    () => matchMedia('(max-width: 600px)').matches,
  )
  matchMedia('(max-width: 600px)').onchange = (e) => setNarrow(e.matches)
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
      <Breadcrumbs
        aria-label="Location"
        maxItems={narrow ? 2 : undefined}
        itemsBeforeCollapse={1}
        items={[
          { label: 'Operations', href: '/operations' },
          { label: 'Payments', href: '/payments' },
          { label: 'EU', href: '/eu' },
          { label: 'INC-184', current: true },
        ]}
      />
      <Title level={1}>INC-184</Title>
      <Tabs
        label="Incident views"
        value={view}
        options={views.map((label) => ({ value: label, label }))}
        onStateChange={(_e, { next }) => {
          if (next) {
            setView(next)
            const url = new URL(location.href)
            url.searchParams.set('view', next.toLowerCase())
            history.replaceState(null, '', url)
          }
        }}
      >
        {views.map((name) => (
          <TabPanel key={name} value={name}>
            <h2>{name}</h2>
            <p>
              {name === 'Summary'
                ? 'Payment processing delayed.'
                : name === 'Events'
                  ? 'Investigation started.'
                  : 'No notes yet.'}
            </p>
          </TabPanel>
        ))}
      </Tabs>
    </main>
  )
}
