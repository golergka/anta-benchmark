// Let operators inspect a trace, select a time span, and take notes.
import { useEffect, useRef, useState } from 'react'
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

export function App() {
  const [offset, setOffset] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [span, setSpan] = useState<number[] | null>(null)
  const [expanded, setExpanded] = useState(false)
  const markerRow = useRef<HTMLDivElement>(null)
  const notes = useRef<HTMLTextAreaElement>(null)
  const sizeControl = useRef<HTMLButtonElement>(null)
  const dragStart = useRef<number | null>(null)

  useEffect(() => {
    const row = markerRow.current!
    const markEdges = () => {
      row.dataset.hiddenBefore = String(row.scrollLeft > 1)
      row.dataset.hiddenAfter = String(
        row.scrollLeft + row.clientWidth < row.scrollWidth - 1,
      )
    }
    const observer = new ResizeObserver(markEdges)
    observer.observe(row)
    row.addEventListener('scroll', markEdges, { passive: true })
    markEdges()
    return () => {
      row.removeEventListener('scroll', markEdges)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const trace = document.querySelector('.trace')!
    function moveWindow(event: Event) {
      const wheel = event as WheelEvent
      if (
        wheel.ctrlKey ||
        (wheel.deltaY < 0 ? offset <= 0 : offset >= maxOffset)
      )
        return
      wheel.preventDefault()
      setOffset((previous) =>
        within(previous + Math.round(wheel.deltaY), 0, maxOffset),
      )
    }
    trace.addEventListener('wheel', moveWindow, { passive: false })
    return () => trace.removeEventListener('wheel', moveWindow)
  }, [offset])

  return (
    <main>
      <h1>Trace Explorer</h1>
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
      <div
        role="region"
        aria-label="Request trace"
        className="trace"
        tabIndex={0}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          const bounds = event.currentTarget.getBoundingClientRect()
          const start = traceTime(
            event.clientX - bounds.left,
            bounds.width,
            offset,
            zoom,
          )
          dragStart.current = start
          event.currentTarget.setPointerCapture(event.pointerId)
          setSpan([start, start])
        }}
        onPointerMove={(event) => {
          const start = dragStart.current
          if (start === null) return
          const bounds = event.currentTarget.getBoundingClientRect()
          const end = traceTime(
            event.clientX - bounds.left,
            bounds.width,
            offset,
            zoom,
          )
          setSpan([Math.min(start, end), Math.max(start, end)])
        }}
        onLostPointerCapture={() => {
          dragStart.current = null
        }}
      >
        <Plot offset={offset} zoom={zoom} span={span} />
      </div>
      <Readouts offset={offset} zoom={zoom} span={span} />
      <button type="button" onClick={() => setSpan([offset, offset + 40])}>
        Select first 40 ms
      </button>
      <div
        className="markers"
        ref={markerRow}
        role="region"
        aria-label="Milestones"
        tabIndex={0}
      >
        {markers.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="inspector-bay">
        <section
          className={expanded ? 'inspector fullscreen' : 'inspector'}
          aria-label="Inspector"
          onKeyDown={(event) => {
            if (!expanded) return
            if (event.key === 'Escape') {
              setExpanded(false)
              sizeControl.current?.focus()
            }
            if (event.key === 'Tab') {
              event.preventDefault()
              if (event.target === sizeControl.current) notes.current?.focus()
              else sizeControl.current?.focus()
            }
          }}
        >
          <button
            ref={sizeControl}
            type="button"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Restore inspector' : 'Expand inspector'}
          </button>
          <label>
            Trace notes
            <textarea ref={notes} />
          </label>
        </section>
      </div>
      <TraceEvents />
    </main>
  )
}
