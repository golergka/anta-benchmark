// Supply the handoff text and log entries for each version of the report.
export const shortNote =
  'Most traffic stayed on the primary route. The secondary region handled a short spike after lunch while the operator checked the queues. The next shift should verify the reconciliation report before changing capacity.'

export function HandoffLog({ revision }: { revision: number }) {
  return (
    <section aria-label="Current handoff" data-shift-brief>
      <h3>
        {revision === 0 ? 'Morning handoff' : `Revised handoff ${revision}`}
      </h3>
      <p>
        <em>{revision === 0 ? 'Review pending' : 'Queues reconciled'}</em>
      </p>
      <ol>
        {Array.from({ length: 16 }, (_, index) => (
          <li key={index}>
            Check {index + 1} ·{' '}
            {index % 2 ? 'Backup verified' : 'Primary verified'}
          </li>
        ))}
      </ol>
    </section>
  )
}
