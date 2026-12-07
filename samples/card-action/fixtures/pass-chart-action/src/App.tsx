// Exercise the prompt variant for the card action sample.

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
      <svg
        role="img"
        aria-label="Request volume trend"
        viewBox="0 0 100 28"
        width="100%"
        height="45"
      >
        <path
          fill="none"
          stroke="currentColor"
          d="M0 20 L25 15 L45 19 L70 5 L100 11"
        />
      </svg>
      {details && <p>Peak: 4.18k</p>}
    </Card>
  )
}
