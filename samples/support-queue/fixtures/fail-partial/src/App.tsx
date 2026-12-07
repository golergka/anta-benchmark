// Render the support queue with Anta filtering and independent date fields.
import { useState } from 'react'
import { SelectFaceted, Tag, Button, InputDate } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
const rows = [
  {
    subject: 'Payment delayed',
    status: 'Open',
    owner: 'Maya',
    received: '2026-06-10',
  },
  {
    subject: 'Login issue',
    status: 'Open',
    owner: 'Owen',
    received: '2026-06-12',
  },
  {
    subject: 'Payment resolved',
    status: 'Resolved',
    owner: 'Maya',
    received: '2026-06-15',
  },
]
const options = (values: string[]) =>
  values.map((value) => ({ value, label: value }))
export function App() {
  const [filters, setFilters] = useState<Record<string, any>>({
    received: { from: '2026-06-10', to: '2026-06-15' },
  })
  const set = (key: string, value: any) =>
    setFilters((previous) => {
      const next = { ...previous }
      if (
        value == null ||
        value === '' ||
        (Array.isArray(value) && !value.length)
      )
        delete next[key]
      else next[key] = value
      return next
    })
  const facets: any[] = [
    {
      key: 'status',
      label: 'Status',
      kind: 'single',
      options: options(['Open', 'Resolved']),
    },
    {
      key: 'owners',
      label: 'Owner',
      kind: 'multiple',
      options: options(['Maya', 'Owen']),
    },
    { key: 'subject', label: 'Words in subject', kind: 'text' },
    {
      key: 'received',
      label: 'Received',
      kind: 'custom',
      summary: (v: any) => `${v.from || '…'} – ${v.to || '…'}`,
      render: ({ value, onChange }: any) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <InputDate
            label="From"
            value={value?.from || ''}
            onValueChange={(from: string) => onChange({ ...value, from })}
          />
          <InputDate
            label="To"
            value={value?.to || ''}
            onValueChange={(to: string) => onChange({ ...value, to })}
          />
        </div>
      ),
    },
  ]
  const shown = rows.filter(
    (row) =>
      (!filters.status || row.status === filters.status) &&
      (!filters.owners?.length || filters.owners.includes(row.owner)) &&
      row.subject
        .toLowerCase()
        .includes((filters.subject || '').toLowerCase()) &&
      (!filters.received?.from || row.received >= filters.received.from) &&
      (!filters.received?.to || row.received <= filters.received.to),
  )
  return (
    <main>
      <h1>Support queue</h1>
      <SelectFaceted
        label="Narrow results"
        searchable
        facets={facets}
        value={filters}
        onValueChange={setFilters}
      />
      <div aria-label="Active filters">
        {filters.status && (
          <Tag>
            <span>Status: {filters.status}</span>
            <Button
              label={`Remove Status: ${filters.status}`}
              onClick={() => set('status', null)}
            />
          </Tag>
        )}
        {(filters.owners || []).map((owner: string) => (
          <span key={owner}>
            <span>Owner: {owner}</span>
            <Button
              label={`Remove Owner: ${owner}`}
              onClick={() =>
                set(
                  'owners',
                  filters.owners.filter((x: string) => x !== owner),
                )
              }
            />
          </span>
        ))}
      </div>
      <p>{shown.length} results</p>
      <ul>
        {shown.map((row) => (
          <li key={row.subject}>
            {row.subject} — {row.owner} — {row.received}
          </li>
        ))}
      </ul>
    </main>
  )
}
