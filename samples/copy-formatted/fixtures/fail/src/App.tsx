// Render the failing fixture for the copy formatted sample.

import { ButtonCopy } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <main>
      <div aria-label="Toolbar">
        <ButtonCopy copy="Release format: HTML" label="Copy format" />
        {/* The relative lookup starts outside the article and cannot resolve the intended source. */}
        <ButtonCopy copyNode="#release" label="Copy release" />
      </div>
      <article id="release">
        <h1>Spring release</h1>
        <p>
          <strong>New</strong> search and <em>faster</em> reports.
        </p>
      </article>
    </main>
  )
}
