// Render the custom color failing fixture for the success tag sample.

import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  // The literal color looks green, but the Anta use check expects the named success tone.
  return <Tag tone="#18794e" label="Passed" />
}
