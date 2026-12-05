// Render the passing fixture for the expander route state sample.

import { useState } from 'react'
import { Expander } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
function sectionFromUrl() {
  return new URLSearchParams(window.location.search).get('section') ===
    'details'
    ? 'details'
    : 'summary'
}
export function App() {
  const [section, setSection] = useState(sectionFromUrl)
  const navigate = (next: string) => {
    history.pushState({}, '', `?section=${next}`)
    setSection(next)
  }
  return (
    <main>
      {/* A registered Expander applies its requested panel and keeps that choice in the URL. */}
      <Expander
        title="Summary"
        open={section === 'summary'}
        onStateChange={() => navigate('summary')}
      >
        Summary answer
      </Expander>
      <Expander
        title="Details"
        open={section === 'details'}
        onStateChange={() => navigate('details')}
      >
        Details answer
      </Expander>
    </main>
  )
}
