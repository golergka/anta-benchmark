// Render the passing fixture for the steps preview sample.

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
      {/* The controlled setup tabs accept the state request, which also drives the phase preview. */}
      <Steps
        label="Setup"
        options={options}
        value={phase}
        onStateChange={(_, { next }) => {
          if (next) setPhase(next)
        }}
      />
      <p>
        Selected phase: <output>{phase}</output>
      </p>
    </main>
  )
}
