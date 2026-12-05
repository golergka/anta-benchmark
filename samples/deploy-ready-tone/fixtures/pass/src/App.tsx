// Render the passing fixture for the deploy ready tone sample.

import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  // The documented success tone supplies both the required semantic tone and green styling.
  return <Tag tone="success" value="Ready to deploy" />
}
