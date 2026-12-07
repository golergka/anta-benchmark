// Show the three run statuses and filter completed runs without changing their badges.

import { useState } from 'react'
import { Tag } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  const [completed, setCompleted] = useState(false)
  return (
    <main>
      <label>
        Filter runs
        <select
          value={completed ? 'completed' : 'all'}
          onChange={(e) => setCompleted(e.target.value === 'completed')}
        >
          <option value="all">All runs</option>
          <option value="completed">Completed runs</option>
        </select>
      </label>
      <ul>
        <li>
          <span>Integration tests</span>
          <Tag tone="warning" value="Timed out" />
        </li>
        <li>
          <span>Build</span>
          <Tag tone="success" value="Passed" />
        </li>
        {!completed && (
          <li>
            <span>Type check</span>
            <Tag tone="neutral" value="Queued" />
          </li>
        )}
      </ul>
    </main>
  )
}
