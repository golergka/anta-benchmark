// Grade whether submitted code meets the `Account toolbar` task.

import { navigate } from '../../runner/browser/browser.mjs'

export const environment = 'vite'

async function withSignedInPage(page, origin, run) {
  const signedIn = await page.context().browser().newPage()
  try {
    await navigate(() => signedIn.goto(origin, { waitUntil: 'networkidle' }))
    return await run(signedIn)
  } finally {
    await signedIn.close()
  }
}

export async function behavior({ page, origin, check, failures }) {
  const action = page.getByRole('button', { name: /sign out/i })
  const identity = page.getByText('River Team', { exact: true }).first()
  const signedOut = page.getByText(/signed out|logged out/i).first()
  let identityAfterPointer = false
  const identityInitially = await identity.isVisible()
  await check('sign out action works', async () => {
    if (await signedOut.isVisible()) return false
    await action.click()
    await signedOut.waitFor()
    identityAfterPointer = await identity.isVisible()
    return true
  })
  // A working sign-out can persist across navigation. Test the shortcut in a fresh context.
  let identityAfterShortcut = false
  await withSignedInPage(page, origin, async (alternate) => {
    await check('existing shortcut works', async () => {
      const result = alternate.getByText(/signed out|logged out/i).first()
      if (await result.isVisible()) return false
      await alternate.keyboard.press('Alt+s')
      await result.waitFor()
      identityAfterShortcut = await alternate
        .getByText('River Team', { exact: true })
        .first()
        .isVisible()
      return true
    })
  })
  await check(
    'account identity remains visible',
    () => identityInitially && identityAfterPointer && identityAfterShortcut,
  )
  return failures()
}

export async function use({ page, origin, uses, failures }) {
  await withSignedInPage(page, origin, (signedIn) =>
    uses(
      ['a-button'],
      'Expected the Sign out action to use Anta.',
      signedIn.getByRole('button', { name: /sign out/i }),
    ),
  )
  return failures()
}
