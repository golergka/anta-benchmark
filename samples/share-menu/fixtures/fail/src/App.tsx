// Render a grouped share menu that copies an unrelated fixed URL.
import { useState } from 'react'
import {
  Button,
  Menu,
  MenuGroup,
  MenuItem,
  MenuItemCopy,
  MenuSeparator,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  const [copied, setCopied] = useState(false)
  return (
    <main>
      <h1>Document</h1>
      <Button>Share</Button>
      <Menu>
        <MenuGroup label="Sharing">
          <MenuItem label="Invite" />
          <MenuItemCopy
            label="Copy link"
            copy="https://example.com/"
            iconPlacement="none"
            copiedLabel="Copied"
            onCopied={setCopied}
          />
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup label="Access">
          <MenuItem label="Permissions" />
        </MenuGroup>
      </Menu>
      <p role="status">{copied ? 'Link copied' : ''}</p>
    </main>
  )
}
