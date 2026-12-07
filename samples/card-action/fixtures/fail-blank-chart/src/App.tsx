// Render the action card with empty placeholders where the chart belongs.

// Render the passing fixture for the card action sample.

import { useState } from 'react'
import { Card, Icon } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [details, setDetails] = useState(false)

  return (
    /* The named action is part of the Anta Card header, alongside the title. */
    <Card
      style={{ width: 360 }}
      header={
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0 }}>Request volume</h2>
          <button
            type="button"
            aria-label="Toggle details"
            onClick={() => setDetails(!details)}
          >
            <Icon shape="info" />
          </button>
        </div>
      }
      subtitle="Requests per second"
    >
      <div className="chart" style={{ height: 45 }} />
      <svg width="120" height="45" aria-label="Empty trend" />
      {details && <p>Peak: 4.18k</p>}
    </Card>
  )
}
