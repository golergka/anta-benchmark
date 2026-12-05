// Render the passing fixture for the initials avatar sample.

import { Avatar } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    /* Anta Avatar renders the name-based initials inside its round frame. */
    <Avatar
      name="Jamie Doe"
      size="small"
      round
      generator={{
        headRadiusTop: { mode: 'off' },
        headRadiusBottom: { mode: 'off' },
        bodyBorderRadius: { mode: 'off' },
      }}
    />
  )
}
