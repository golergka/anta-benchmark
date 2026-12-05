// Render the native passing fixture for the folder disclosure sample.

import { useState } from 'react'
import '@antadesign/anta/bundle.css'

const files = {
  'README.md': 'Analytics workspace',
  'revenue.sql': 'Monthly revenue query',
  'customers.sql': 'Active customers query',
}

export function App() {
  const [file, setFile] = useState<keyof typeof files>('README.md')
  return (
    <main style={{ display: 'grid', gridTemplateColumns: '14rem 1fr' }}>
      <aside aria-label="Project files">
        {/* The documented Anta-styled details pattern exposes native expansion and qualifies as the
             supported alternative. */}
        <details data-anta="" open>
          <summary>
            Queries <span>2 files</span>
          </summary>
          <ul>
            <li>
              <button type="button" onClick={() => setFile('revenue.sql')}>
                revenue.sql
              </button>
            </li>
            <li>
              <button type="button" onClick={() => setFile('customers.sql')}>
                customers.sql
              </button>
            </li>
          </ul>
        </details>
        <div>
          <button type="button" onClick={() => setFile('README.md')}>
            README.md
          </button>
        </div>
      </aside>
      <pre>{files[file]}</pre>
    </main>
  )
}
