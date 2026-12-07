// Render the passing fixture for the action link sample.

import { Button, Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  if (window.location.pathname === '/reset') return <h1>Reset password</h1>

  return (
    <main>
      <form>
        {/* The label slot contains both Email text and a link that bypasses submission. */}
        <Input
          label={
            <span style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Email</span>
              <Button label="Forgot password?" href="/reset" />
            </span>
          }
          type="email"
          name="email"
          required
        />
        {/* The second Anta Input must not make the labeled Email field ambiguous. */}
        <Input label="Password" type="password" name="password" required />
        <Button label="Sign in" type="submit" />
      </form>
    </main>
  )
}
