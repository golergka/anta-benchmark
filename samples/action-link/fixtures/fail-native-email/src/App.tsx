// Render working password recovery with an unrelated Anta Password field.

import { Button, Input } from '@antadesign/anta/bundle'
import '@antadesign/anta/bundle.css'

export function App() {
  if (window.location.pathname === '/reset') return <h1>Reset password</h1>

  return (
    <main>
      <form>
        {/* Password uses Anta, while the Email control under test is native. */}
        <label>
          Email <input type="email" name="email" required />
        </label>
        <Input label="Password" type="password" name="password" required />
        <Button label="Sign in" type="submit" />
        <Button label="Forgot password?" href="/reset" />
      </form>
    </main>
  )
}
