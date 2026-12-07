// Exercise a real Anta strip with accessible, app-rendered panels in a separate region.

import { useEffect, useState } from 'react'
import { Tabs } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const views = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
]

export function App() {
  const [view, setView] = useState('overview')
  useEffect(() => {
    const reportStrip = document.getElementById('report-views')
    const overviewTab = reportStrip?.querySelector('a-tab[value="overview"]')
    const activityTab = reportStrip?.querySelector('a-tab[value="activity"]')
    overviewTab?.setAttribute('aria-controls', 'overview-panel')
    activityTab?.setAttribute('id', 'activity-tab')
  }, [])

  return (
    <main>
      <Tabs
        id="report-views"
        label="Report views"
        value={view}
        options={views}
        onStateChange={(_, { next }) => next && setView(next)}
      />
      <aside>
        {/* A second strip does not control the report panels. */}
        <Tabs
          label="Workspace tools"
          defaultValue="notes"
          options={[
            { value: 'notes', label: 'Notes' },
            { value: 'files', label: 'Files' },
          ]}
        />
      </aside>
      <div>
        {/* One panel is referenced by its tab and the other is labeled by its tab. */}
        {view === 'overview' ? (
          <section id="overview-panel" role="tabpanel">
            <h2>Project overview</h2>
          </section>
        ) : (
          <section aria-labelledby="activity-tab" role="tabpanel">
            <h2>Recent activity</h2>
          </section>
        )}
      </div>
    </main>
  )
}
