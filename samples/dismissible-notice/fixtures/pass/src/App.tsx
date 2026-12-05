// Render the passing fixture for the dismissible notice sample.

import { Banner } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  // Using the Banner dismissal control produces the expected close request for pointer and keyboard.
  return <Banner message="Example notice" />
}
