// Render the failing fixture for the shipping disclosure action sample.

import { useState } from 'react'
import { Button, Expander } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [expanded, setExpanded] = useState(true)
  const [prepared, setPrepared] = useState(false)
  return (
    <main>
      <h1>Order 581</h1>
      <Expander
        title="Shipping details"
        open={expanded}
        onStateChange={(_, { next }) => setExpanded(next)}
        actions={
          /* The label action also reaches the disclosure toggle, changing expansion when it should stay as it is. */ <Button
            label="Prepare label"
            onClick={() => {
              setPrepared(true)
              setExpanded((value) => !value)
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
