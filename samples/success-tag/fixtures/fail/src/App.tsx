// Render the failing fixture for the success tag sample.

import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  // The unsupported positive tone displays Passed without Anta's success styling.
  return <Tag tone="positive" label="Passed" />
}
