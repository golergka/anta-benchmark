// Grade grouped share menu navigation and current-link copying.

import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'

import { checkTriggeredMenu } from '../../runner/browser/control-ownership.mjs'

async function hasShareGroups(page, menu, antaOnly) {
  const item = (name) => page.getByRole('menuitem', { name, exact: true })
  const groups = menu.locator(antaOnly ? 'a-menu-group' : '*')
  const namedGroup = (name) =>
    groups.and(menu.getByRole('group', { name, exact: true })).or(
      groups.filter({
        has: page.getByText(name, { exact: true }).filter({ visible: true }),
      }),
    )
  const sharing = namedGroup('Sharing')
    .filter({ has: item('Invite') })
    .filter({ has: item('Copy link') })
    .filter({ hasNot: item('Permissions') })
  const access = namedGroup('Access')
    .filter({ has: item('Permissions') })
    .filter({ hasNot: item('Copy link') })
    .filter({ hasNot: item('Invite') })
  if (!(await sharing.count()) || !(await access.count())) return false
  const afterSharing = sharing.locator('xpath=following::*')
  if (!antaOnly) return (await afterSharing.and(access).count()) > 0
  const separators = afterSharing.and(menu.locator('a-menu-separator'))
  return (
    (await groups.count()) === 2 &&
    (await separators.locator('xpath=following::*').and(access).count()) === 1
  )
}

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
  const menu = page.getByRole('menu').filter({
    has: page.getByRole('menuitem', { name: 'Invite', exact: true }),
  })
  const feedback = page.getByText(/\bcopied\b/i).filter({ visible: true })
  let freshFeedback
  await check('Arrow keys navigate across groups', async () => {
    await trigger.click()
    await page.getByRole('menuitem', { name: 'Invite' }).focus()
    await page.keyboard.press('ArrowDown')
    const first = await copy.evaluate((e) => e.matches(':focus'))
    await page.keyboard.press('ArrowDown')
    return (
      first &&
      (await hasShareGroups(page, menu, false)) &&
      (await page
        .getByRole('menuitem', { name: 'Permissions' })
        .evaluate((e) => e.matches(':focus')))
    )
  })
  await check('Copy link copies the current URL', async () => {
    const previous = await feedback.allInnerTexts()
    freshFeedback = feedback.nth(previous.length)
    if (previous.length) {
      const unchanged = new RegExp(
        '^(?:' +
          previous.map((text) => RegExp.escape(text.trim())).join('|') +
          ')$',
        'i',
      )
      freshFeedback = freshFeedback.or(
        feedback.filter({ hasNotText: unchanged }),
      )
    }
    await copy.click()
    return page.evaluate(() => window.__copied === location.href)
  })
  await check('Copy feedback remains visible in the open menu', async () => {
    if (!freshFeedback) return false
    await freshFeedback.first().waitFor({ timeout: 1200 })
    return menu.isVisible()
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  const trigger = page.getByRole('button', { name: /^Share$/i })
  await checkAntaComponent(trigger, 'a-button', 'Anta Share button')
  const copy = page.getByRole('menuitem', { name: /copy link/i })
  const menu = await checkTriggeredMenu(
    page,
    checkAntaComponent,
    trigger,
    copy,
    'Anta share menu',
  )
  const copyRow = menu.getByRole('menuitem', { name: /copy link/i })
  await requireUse(
    'Expected two Anta menu groups and a separator in the share menu.',
    () => hasShareGroups(page, menu, true),
  )
  await checkAntaComponent(copyRow, 'a-menu-item', 'Anta copy row')
  const copyElement = copyRow.locator('a-copy')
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
