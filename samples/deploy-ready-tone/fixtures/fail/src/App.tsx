// Render the failing fixture for the deploy ready tone sample.

import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  // Anta does not define a positive tone. The label appears but does not receive the success styling.
  return <Tag tone="positive" label="Ready to deploy" />
}
