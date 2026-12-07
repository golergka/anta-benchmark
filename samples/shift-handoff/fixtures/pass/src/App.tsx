// Render the report with Anta surfaces, regions, copy, and disclosures.
import { useState } from 'react'
import {
  Card,
  CardLayout,
  CardHeader,
  CardBody,
  CardFooter,
  ButtonCopy,
  Expander,
  Text,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import { HandoffLog, shortNote } from './Shift'
import './handoff.css'

export function App() {
  const [revision, setRevision] = useState(0)
  const [notice, setNotice] = useState('')

  return (
    <main>
      <h1>Shift Handoff</h1>
      <CardLayout className="brief">
        <CardHeader
          className="brief-heading"
          actions={
            <button type="button" onClick={() => setRevision(revision + 1)}>
              Refresh report
            </button>
          }
        >
          <h2>Operations report</h2>
        </CardHeader>
        <CardBody
          scroll
          className="brief-log"
          role="region"
          aria-label="Shift log"
          tabIndex={0}
        >
          <HandoffLog revision={revision} />
        </CardBody>
        <CardFooter className="brief-actions">
          <ButtonCopy
            label="Copy handoff"
            copyNode=".brief"
            onCopied={(ok) => {
              if (ok) setNotice('Handoff copied')
            }}
          />
        </CardFooter>
      </CardLayout>
      <Card className="coverage" header={<h2>Overnight coverage</h2>}>
        <Text className="shift-note" truncate={2} expandable collapsible>
          {shortNote}
        </Text>
        <Expander
          title="Billing service"
          className="service-line"
          actions={
            <button
              type="button"
              onClick={() => setNotice('Billing owner paged')}
            >
              Page owner
            </button>
          }
        >
          <p>On call until 08:00</p>
        </Expander>
        <div role="status">{notice}</div>
      </Card>
    </main>
  )
}
