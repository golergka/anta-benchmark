// Render a working native Share menu alongside unrelated, hidden Anta controls.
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
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  return (
    <main>
      <h1>Document</h1>
      <Button onClick={() => setOpen(!open)}>Share</Button>
      {open && (
        <div
          role="menu"
          onKeyDown={(event) => {
            if (event.key !== 'ArrowDown') return
            const items = Array.from(
              event.currentTarget.querySelectorAll('button'),
            )
            items[
              (items.indexOf(document.activeElement as HTMLButtonElement) + 1) %
                items.length
            ].focus()
          }}
        >
          <div role="group" aria-label="Sharing">
            <button role="menuitem">Invite</button>
            <button
              role="menuitem"
              onClick={async () => {
                await navigator.clipboard.writeText(location.href)
                setCopied(true)
              }}
            >
              Copy link
            </button>
          </div>
          <hr />
          <div role="group" aria-label="Access">
            <button role="menuitem">Permissions</button>
          </div>
          {copied && <p role="status">Link copied</p>}
        </div>
      )}
      <section hidden>
        <Menu>
          <MenuGroup label="Sharing">
            <MenuItem label="Invite" />
            <MenuItemCopy label="Copy link" copyUrl />
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup label="Access">
            <MenuItem label="Permissions" />
          </MenuGroup>
        </Menu>
      </section>
    </main>
  )
}
