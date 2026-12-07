// Define the trace data and render the plot and its readouts.
export const maxOffset = 120

export const markers = [
  'Request queued',
  'Worker assigned',
  'Cache checked',
  'Report composed',
  'Response sent',
  'Cleanup complete',
]

export function within(value: number, lower: number, upper: number) {
  return Math.max(lower, Math.min(upper, value))
}

export function traceTime(
  x: number,
  width: number,
  offset: number,
  zoom: number,
) {
  return Math.round(offset + within(x / width, 0, 1) * (240 / zoom))
}

export function Plot({
  offset,
  zoom,
  span,
}: {
  offset: number
  zoom: number
  span: number[] | null
}) {
  return (
    <svg
      viewBox={`${offset} 0 ${240 / zoom} 80`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {markers.map((name, index) => (
        <rect
          key={name}
          x={index * 61 + 8}
          y={8 + index * 10}
          width={48}
          height={12}
          fill={index % 2 ? '#477c99' : '#315c75'}
          rx={3}
        />
      ))}
      {span && (
        <rect
          x={span[0]}
          y={0}
          width={span[1] - span[0]}
          height={80}
          fill="#1675c2"
          opacity={0.25}
        />
      )}
    </svg>
  )
}

export function Readouts({
  offset,
  zoom,
  span,
}: {
  offset: number
  zoom: number
  span: number[] | null
}) {
  return (
    <div className="readouts" aria-live="polite">
      <span>Window starts at {offset} ms</span>
      <span>Window width {240 / zoom} ms</span>
      <span>
        {span ? `Selected ${span[0]}–${span[1]} ms` : 'No interval selected'}
      </span>
    </div>
  )
}

export function TraceEvents() {
  return (
    <section className="trace-events">
      <h2>Trace events</h2>
      <ol>
        {markers.map((name, index) => (
          <li key={name}>
            {index * 61 + 8} ms · {name}
          </li>
        ))}
      </ol>
    </section>
  )
}
