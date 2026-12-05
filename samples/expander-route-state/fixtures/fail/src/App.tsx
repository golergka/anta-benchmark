// Render the failing fixture for the expander route state sample.

import { useState } from 'react'
// The unregistered Expander cannot request Details, although the initial URL still opens Summary.
import { Expander } from '@antadesign/anta'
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
