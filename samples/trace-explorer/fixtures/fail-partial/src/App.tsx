// Use Anta for the trace input, inspector, scale control, and milestone edges.
import { useState } from 'react'
import { Box, Capture, Panel } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
import {
  markers,
  maxOffset,
  Plot,
  Readouts,
  TraceEvents,
  traceTime,
  within,
} from './Trace'
import './trace.css'

const region = { role: 'region' }

export function App() {
  const [offset, setOffset] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [span, setSpan] = useState<number[] | null>(null)
  const [expanded, setExpanded] = useState(false)

  return (
    <main>
      <h1>Trace Explorer</h1>
      {/* The working native scale control leaves Slider migration credit unearned. */}
      <label htmlFor="time-scale">Zoom</label>{' '}
      <input
        id="time-scale"
        type="range"
        min={1}
        max={4}
        step={1}
        value={zoom}
        onChange={(event) => setZoom(event.target.valueAsNumber)}
      />
      <Capture
        {...region}
        aria-label="Request trace"
        className="trace"
        tabIndex={0}
        wheelCapture={{ up: offset > 0, down: offset < maxOffset }}
        wheelActivation="hover"
        onWheelInput={(_, { wheelEvent }) =>
          setOffset((previous) =>
            within(previous + Math.round(wheelEvent.deltaY), 0, maxOffset),
          )
        }
        pointerCapture={{ pointerTypes: ['mouse', 'pen'] }}
        onPointerInput={(_, detail) => {
          if (detail.phase === 'cancel') return
          const start = traceTime(
            detail.start.localX,
            detail.boxWidth,
            offset,
            zoom,
          )
          const end = traceTime(detail.localX, detail.boxWidth, offset, zoom)
          setSpan([Math.min(start, end), Math.max(start, end)])
        }}
      >
        <Plot offset={offset} zoom={zoom} span={span} />
      </Capture>
      <Readouts offset={offset} zoom={zoom} span={span} />
      <button type="button" onClick={() => setSpan([offset, offset + 40])}>
        Select first 40 ms
      </button>
      <Box
        className="markers"
        {...region}
        aria-label="Milestones"
        tabIndex={0}
        fade
        fadeSize={16}
      >
        {markers.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </Box>
      <div className="inspector-bay">
        <Panel
          {...region}
          aria-label="Inspector"
          className="inspector"
          maximized={expanded}
          onStateChange={(_, { next }) => setExpanded(next)}
          onKeyDown={(event) => {
            if (expanded && event.key === 'Escape') {
              event.preventDefault()
              setExpanded(false)
            }
          }}
        >
          <button type="button" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Restore inspector' : 'Expand inspector'}
          </button>
          <label>
            Trace notes
            <textarea />
          </label>
        </Panel>
      </div>
      <TraceEvents />
    </main>
  )
}
