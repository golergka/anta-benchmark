// Render the failing fixture for the steps preview sample.

import { useState } from 'react'
import { Steps } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

const options = [
  { value: 'details', label: 'Details', state: 'completed' as const },
  { value: 'review', label: 'Review', state: 'incomplete' as const },
  { value: 'finish', label: 'Finish', state: 'incomplete' as const },
]
export function App() {
  const [phase, setPhase] = useState('details')
  return (
    <main>
      <h1>Project setup</h1>
      {/* The post-change callback cannot drive the controlled selection, so the preview stays on Details. */}
      <Steps
        label="Setup"
        options={options}
        value={phase}
        onValueChange={(_, { value }) => {
          if (value) setPhase(value)
        }}
      />
      <p>
        Selected phase: <output>{phase}</output>
      </p>
    </main>
  )
}
