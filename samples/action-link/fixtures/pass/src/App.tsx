// Render the passing fixture for the action link sample.

import { Button, Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  if (window.location.pathname === '/reset') return <h1>Reset password</h1>

  return (
    <main>
      <form>
        <Input label="Email" type="email" name="email" required />
        <Button label="Sign in" type="submit" />
        {/* Giving the Anta action a destination lets Enter navigate without submitting this form. */}
        <Button label="Forgot password?" href="/reset" />
      </form>
    </main>
  )
}
