// Render the passing fixture for the focus tooltip sample.

import { Tooltip } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  return (
    <main>
      <button aria-label="Copy link">
        ⧉
        {/* Ordinary Tooltip content can open on focus or hover, and Escape leaves the button focused. */}
        <Tooltip delay={50}>
          <span>Copies the share link</span>
        </Tooltip>
      </button>
    </main>
  )
}
