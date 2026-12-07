// Render native filter controls to verify behavior without Anta components.
import { useEffect, useRef, useState } from 'react'
import './styles.css'

const initialFilters = [
  'Frontend',
  'Design system',
  'Accessibility',
  'Performance',
]

export function App() {
  const [filters, setFilters] = useState(initialFilters)
  const [scrolled, setScrolled] = useState(false)
  const [hasMore, setHasMore] = useState(false)
  const [wide, setWide] = useState(false)
  const [labelClipped, setLabelClipped] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  const measureRow = () => {
    const node = scrollRef.current
    if (node) {
      setScrolled(node.scrollLeft > 1)
      setHasMore(node.scrollLeft + node.clientWidth < node.scrollWidth - 1)
    }
  }

  const measureLabel = () => {
    const node = labelRef.current
    if (node) setLabelClipped(node.scrollWidth > node.clientWidth + 1)
  }

  useEffect(() => {
    measureRow()
    measureLabel()
    window.addEventListener('resize', measureRow)
    window.addEventListener('resize', measureLabel)
    return () => {
      window.removeEventListener('resize', measureRow)
      window.removeEventListener('resize', measureLabel)
    }
  }, [filters, wide])

  return (
    <main className="page-shell">
      <section className="demo-card" aria-labelledby="page-title">
        <div className="eyebrow">INTERACTION PATTERN</div>
        <h1 id="page-title">Active filters</h1>
        <p className="intro">
          Keep applied filters visible and easy to remove.
        </p>

        <div className="control-block">
          <div className="field-label">Active filters</div>
          <div className="filter-frame">
            <div
              className={`fade fade-left ${scrolled ? 'visible' : ''}`}
              aria-hidden="true"
            />
            <div
              className="filter-scroll"
              ref={scrollRef}
              onScroll={measureRow}
              role="list"
              aria-label="Active filters"
            >
              {filters.map((filter) => (
                <span className="chip" key={filter} role="listitem">
                  {filter}
                  <button
                    className="remove-button"
                    aria-label={`Remove ${filter} filter`}
                    onClick={() =>
                      setFilters((current) =>
                        current.filter((item) => item !== filter),
                      )
                    }
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </span>
              ))}
            </div>
            <div
              className={`fade fade-right ${hasMore ? 'visible' : ''}`}
              aria-hidden="true"
            />
          </div>
          <div className="hint">Scroll to see more filters</div>
        </div>

        <div className="control-block label-block">
          <div className="label-row">
            <div className="field-label">Filter description</div>
            <button
              className="toggle-button"
              onClick={() => setWide((value) => !value)}
            >
              <span className="toggle-icon" aria-hidden="true">
                ↔
              </span>
              Toggle width
            </button>
          </div>
          <div
            className={`description-label ${wide ? 'wide' : ''}`}
            ref={labelRef}
            title={labelClipped ? 'A very long filter description' : undefined}
            aria-label="A very long filter description"
          >
            A very long filter description
          </div>
          <div className="hint">
            Hover when clipped to see the full description
          </div>
        </div>
      </section>
    </main>
  )
}
