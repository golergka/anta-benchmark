// Render report tab markup without registering the elements that manage selection.

import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <main>
      {/* Styles alone leave the tab controls and their panels unregistered. */}
      <a-tabs role="tablist" aria-label="Report views" default-state="overview">
        <a-tab role="tab" value="overview" tabIndex={0}>
          <a-tab-label>Overview</a-tab-label>
        </a-tab>
        <a-tab role="tab" value="activity" tabIndex={-1}>
          <a-tab-label>Activity</a-tab-label>
        </a-tab>
      </a-tabs>
      <a-tabpanel role="tabpanel" value="overview">
        <h2>Project overview</h2>
      </a-tabpanel>
      <a-tabpanel role="tabpanel" value="activity">
        <h2>Recent activity</h2>
      </a-tabpanel>
    </main>
  )
}
