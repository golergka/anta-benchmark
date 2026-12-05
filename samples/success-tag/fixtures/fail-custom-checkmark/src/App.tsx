// Render the custom checkmark failing fixture for the success tag sample.

export function App() {
  return (
    /* This custom green badge and check mark match the appearance but do not use Anta Tag's named success
        tone. */
    <span
      style={{
        display: 'inline-block',
        color: '#15803d',
        background: '#dcfce7',
        padding: 6,
      }}
    >
      <span aria-hidden="true">✓</span> Passed
    </span>
  )
}
