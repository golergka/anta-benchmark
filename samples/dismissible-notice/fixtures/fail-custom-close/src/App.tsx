// Render the custom close failing fixture for the dismissible notice sample.

import { useState } from 'react'
import { Banner } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [closed, setClosed] = useState(false)
  return (
    /* This app-state button removes the Banner but never triggers its public dismissal request. */
    <Banner
      message="Example notice"
      closable={false}
      dismissed={closed}
      actions={<button onClick={() => setClosed(true)}>Dismiss</button>}
    />
  )
}
