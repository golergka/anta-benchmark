// Render the dismiss action passing fixture for the dismissible notice sample.

import { Banner, Button } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <Banner
      message="Example notice"
      closable={false}
      actions={
        /* The marked action routes pointer and keyboard activation through Banner's actual dismissal mechanism. */ <Button
          label="Dismiss"
          data-banner-dismiss
        />
      }
    />
  )
}
