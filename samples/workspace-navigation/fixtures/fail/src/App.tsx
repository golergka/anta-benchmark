// Render a workspace header with folded navigation without current-page semantics.
import {
  Avatar,
  Breadcrumbs,
  Button,
  Icon,
  Menu,
  MenuItem,
  Title,
} from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'
export function App() {
  return (
    <main>
      <Breadcrumbs
        aria-label="Workspace location"
        maxItems={3}
        itemsBeforeCollapse={1}
        items={[
          { label: 'Home', href: '/' },
          { label: 'Workspace', href: '/workspace' },
          { label: 'Projects', href: '/projects' },
          { label: 'Planning', href: '/planning' },
          { label: 'Roadmap' },
        ]}
      />
      <Button aria-label="Account">
        <Avatar
          name="Alex"
          size="small"
          generator={{
            headRadiusTop: { mode: 'off' },
            headRadiusBottom: { mode: 'off' },
            bodyBorderRadius: { mode: 'off' },
          }}
        />
      </Button>
      <Menu>
        <MenuItem label="Profile" />
      </Menu>
      <Title level={1}>
        <Icon shape="file" /> Roadmap
      </Title>
      <Title level={2}>Recent activity</Title>
    </main>
  )
}
