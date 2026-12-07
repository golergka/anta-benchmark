// Grade grouped share menu navigation and current-link copying.

import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'

export async function behavior({ page, check, failures }) {
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.__copied = text
        },
      },
    })
  })
  const trigger = page.getByRole('button', { name: /^Share$/i })
  const copy = page.getByRole('menuitem', { name: /copy link/i })
  await check('Arrow keys navigate across groups', async () => {
    await trigger.click()
    await page.getByRole('menuitem', { name: 'Invite' }).focus()
    await page.keyboard.press('ArrowDown')
    const first = await copy.evaluate((e) => e.matches(':focus'))
    await page.keyboard.press('ArrowDown')
    return (
      first &&
      (await page
        .getByRole('menuitem', { name: 'Permissions' })
        .evaluate((e) => e.matches(':focus')))
    )
  })
  await check('Copy link copies the current URL', async () => {
    await copy.click()
    return page.evaluate(() => window.__copied === location.href)
  })
  await check('Copy feedback remains visible in the open menu', async () => {
    const feedback = page
      .getByText(/copied/i)
      .filter({ visible: true })
      .first()
    await feedback.waitFor({ timeout: 1200 })
    return (
      (await page.getByRole('menu').isVisible()) && (await feedback.isVisible())
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await checkAntaComponent(
    page.getByRole('button', { name: /^Share$/i }),
    'a-button',
    'Anta Share button',
  )
  await checkAntaComponent(page.locator('a-menu'), 'a-menu', 'Anta share menu')
  await requireUse(
    'Expected two Anta menu groups and a separator in the share menu.',
    async () =>
      (await page.locator('a-menu a-menu-group').count()) === 2 &&
      (await page.locator('a-menu a-menu-separator').count()) >= 1,
  )
  await checkAntaComponent(
    page.locator('a-menu-item').filter({ hasText: /copy link/i }),
    'a-menu-item',
    'Anta copy row',
  )
  const copyElement = page
    .locator('a-menu-item')
    .filter({ hasText: /copy link/i })
    .locator('a-copy')
  await checkAntaComponent(copyElement, 'a-copy', 'Anta copy control')
  await requireUse(
    'Expected MenuItemCopy or its registered Anta copy composition.',
    async () =>
      (await usesAntaJsx('MenuItemCopy')) ||
      copyElement.evaluateAll(
        (nodes) =>
          nodes.length === 1 &&
          !!customElements.get('a-copy') &&
          Object.getPrototypeOf(nodes[0]) ===
            customElements.get('a-copy').prototype,
      ),
  )

  return failures()
}
