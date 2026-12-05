// Render the full bundle failing fixture for the granular retry sample.

import { useState } from 'react'
// The full bundle makes Retry work, but this scenario requires the granular import route.
import { Button, Tag, Title } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [attempts, setAttempts] = useState(0)
  function retry() {
    setAttempts((value) => value + 1)
  }
  return (
    <main>
      <Title>Upload</Title>
      <Tag tone="warning">Waiting</Tag>
      <Button onClick={retry}>Retry</Button>
      <p>
        Attempts: <output>{attempts}</output>
      </p>
    </main>
  )
}
