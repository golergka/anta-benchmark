// Exercise the prompt variant for the card regions sample.

import { Card } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const trend = (label: string) => (
    <figure style={{ margin: 0 }}>
      <svg role="img" aria-label={label + ' trend'} width="180" height="45">
        <path
          d="M0 40 L40 15 L80 25 L120 10 L180 20"
          fill="none"
          stroke="blue"
        />
      </svg>
      <figcaption>Blue line: {label}</figcaption>
    </figure>
  )
  return (
    <main style={{ display: 'flex', gap: 24 }}>
      <Card
        header={<h2 style={{ margin: 0 }}>Request volume</h2>}
        subtitle="Requests per second"
      >
        <p style={{ margin: 0 }}>3.56k</p>
        {trend('Requests')}
      </Card>
      <Card header={<h2 style={{ margin: 0 }}>Latency</h2>}>
        <p>284 ms</p>
        {trend('Response time')}
      </Card>
    </main>
  )
}
