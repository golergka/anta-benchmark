// Render the passing fixture for the shipping disclosure action sample.

import { useState } from 'react'
import { Button, Expander } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [expanded, setExpanded] = useState(true)
  const [prepared, setPrepared] = useState(false)
  return (
    <main>
      <h1>Order 581</h1>
      {/* Expander's actions slot keeps the label button independently operable without triggering
           disclosure. */}
      <Expander
        title="Shipping details"
        open={expanded}
        onStateChange={(_, { next }) => setExpanded(next)}
        actions={
          <Button
            label="Prepare label"
            onClick={() => {
              setPrepared(true)
            }}
          />
        }
      >
        <p>Ground shipping</p>
      </Expander>
      {prepared && <p role="status">Label ready for order 581</p>}
    </main>
  )
}
