// Render the extra failing fixture for the copy formatted sample.

import { ButtonCopy } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <main>
      {/* The marked source contains the toolbar, so copying it includes the neighboring format control. */}
      <article id="release" data-copy-source>
        <div aria-label="Toolbar">
          <ButtonCopy copy="Release format: HTML" label="Copy format" />
          <ButtonCopy copyNode label="Copy release" />
        </div>
        <h1>Spring release</h1>
        <p>
          <strong>New</strong> search and <em>faster</em> reports.
        </p>
      </article>
    </main>
  )
}
