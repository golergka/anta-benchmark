// Copy the current URL with all actions in one group and a pre-existing status message.

import {
  Button,
  Menu,
  MenuGroup,
  MenuItem,
  MenuSeparator,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  return (
    <main>
      <h1>Document</h1>
      <p role="status">Copied yesterday</p>
      <Button>Share</Button>
      <Menu>
        <MenuGroup label="Sharing">
          <MenuItem label="Invite" />
          <MenuItem label="Copy link" data-menu-open="">
            <a-copy copy-url="" />
          </MenuItem>
          <MenuItem label="Permissions" />
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup label="Access" />
      </Menu>
    </main>
  )
}
