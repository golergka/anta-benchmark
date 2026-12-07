// Render a controlled, validated project setup flow for the reference fixture.
import { useState } from 'react'
import { Steps, TabPanel, Input, Select, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [phase, setPhase] = useState('details')
  const [name, setName] = useState('')
  const [region, setRegion] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [completed, setCompleted] = useState(0)
  const phases = ['details', 'region', 'review']
  const index = phases.indexOf(phase)
  function advance() {
    if (index === 0 && !name.trim()) {
      setError('Enter a project name')
      return
    }
    if (index === 1 && !region) {
      setError('Choose a region')
      return
    }
    setError('')
    setCompleted(Math.max(completed, index + 1))
    setPhase(phases[index + 1])
  }
  return (
    <main>
      <h1>Project setup</h1>
      <Steps
        label="Setup"
        value={phase}
        onStateChange={(_, { next }) => {
          if (next && phases.indexOf(next) <= completed) setPhase(next)
        }}
        options={phases.map((value, i) => ({
          value,
          label: ['Details', 'Region', 'Review'][i],
          state:
            i < completed ? ('completed' as const) : ('incomplete' as const),
          disabled: i > completed,
        }))}
      >
        <TabPanel value="details">
          <Input
            label="Project name"
            value={name}
            onValueChange={(_, detail) => setName(detail.value)}
          />
        </TabPanel>
        <TabPanel value="region">
          <Select
            label="Region"
            options={[
              { value: 'east', label: 'East' },
              { value: 'west', label: 'West' },
            ]}
            value={region}
            onValueChange={setRegion}
          />
        </TabPanel>
        <TabPanel value="review">
          <h2>Review</h2>
          <p>
            {name} — {region}
          </p>
          <Button label="Submit" onClick={() => setSubmitted(true)} />
        </TabPanel>
      </Steps>
      {error && <p role="alert">{error}</p>}
      {index > 0 && (
        <Button
          label="Back"
          onClick={() => {
            setError('')
            setPhase(phases[index - 1])
          }}
        />
      )}
      {index < 2 && <Button label="Continue" onClick={advance} />}
      {submitted && (
        <p>
          Submitted: {name} — {region}
        </p>
      )}
    </main>
  )
}
