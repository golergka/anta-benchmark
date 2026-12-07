// Render removable chips with Anta edge fades and clipping-aware help.
import { useState } from 'react'
import { Box, Button, Tag, Tooltip } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [tags, setTags] = useState([
    'Frontend',
    'Design system',
    'Accessibility',
    'Performance',
  ])
  const [wide, setWide] = useState(false)
  return (
    <main>
      <Box
        fade
        display="flex"
        gap={6}
        style={{ width: 220, overflowX: 'auto', flexWrap: 'nowrap' }}
      >
        {tags.map((tag) => (
          <Tag key={tag} label={tag} style={{ flex: '0 0 auto' }}>
            {/* The named removal action keeps Box measuring the remaining tags. */}
            <Button
              native
              icon="x"
              size="small"
              priority="quaternary"
              paddingless
              onClick={() => setTags(tags.filter((t) => t !== tag))}
              aria-label={`Remove ${tag}`}
            />
          </Tag>
        ))}
      </Box>
      <p>
        <span
          style={{
            display: 'inline-block',
            width: wide ? 400 : 120,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
          }}
        >
          A very long filter description
          <Tooltip truncatedOnly delay={50}>
            A very long filter description
          </Tooltip>
        </span>
      </p>
      <Button onClick={() => setWide(!wide)}>Toggle width</Button>
    </main>
  )
}
