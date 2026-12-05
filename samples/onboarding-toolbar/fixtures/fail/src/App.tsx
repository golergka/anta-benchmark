// Render the failing fixture for the onboarding toolbar sample.

import { h } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { onSignOutShortcut } from './account'

export function App() {
  const [signedOut, setSignedOut] = useState(false)
  const signOut = () => setSignedOut(true)
  useEffect(() => onSignOutShortcut(signOut), [])
  // The native Sign out action works, but it does not migrate the action to Anta.
  return h(
    'main',
    {},
    h('h1', {}, 'River Team'),
    h('button', { onClick: signOut }, 'Sign out'),
    h('p', { role: 'status' }, signedOut ? 'Signed out' : 'Signed in'),
  )
}
