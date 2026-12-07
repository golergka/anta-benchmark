// Grade whether submitted code meets the `Registered Anta menu keyboard behavior` task.

import { checkTriggeredMenu } from '../../runner/browser/control-ownership.mjs'

import { attachedAndPainted } from '../../runner/browser/locators.mjs'

const focusStep = 'Keyboard opens the actions menu and focuses Duplicate'
const itemsStep = 'The open menu offers Rename, Duplicate, and Archive'
const activationStep = 'Enter activates Duplicate'

async function actionsTrigger(page) {
  const button = page.getByRole('button')
  const namedTrigger = button
    .filter({ hasText: /\bActions\b/i })
    .or(page.getByRole('button', { name: /\bActions\b/i }))
  const menuTrigger = button.and(page.locator('[aria-haspopup="menu"]'))
  const namedCount = await namedTrigger.count()
  const popupCount = namedCount ? 0 : await menuTrigger.count()
  return namedCount ? namedTrigger : popupCount ? menuTrigger : button
}

export async function behavior({ page, check, note, failures }) {
  const menu = page.locator('a-menu')
  const trigger = await actionsTrigger(page)
  const item = (name) => page.getByRole('menuitem', { name, exact: true })
  const duplicate = item('Duplicate')
  const focused = await check(focusStep, async () => {
    if ((await trigger.count()) !== 1) {
      if (
        !(await trigger.count()) &&
        (await menu
          .locator('a-button, button')
          .evaluateAll((buttons) =>
            buttons.some((candidate) =>
              /\bActions\b/i.test(
                candidate.getAttribute('aria-label') ?? candidate.textContent,
              ),
            ),
          ))
      ) {
        note('interactionErrors', {
          [focusStep]:
            'The Actions button is inside the closed menu and cannot be focused',
        })
      }
      return false
    }
    await trigger.focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('ArrowDown')
    if (!(await attachedAndPainted(duplicate))) return false
    return duplicate.evaluate((element) => {
      let active = element.ownerDocument.activeElement
      while (active) {
        if (active === element || element.contains(active)) return true
        if (
          element.id &&
          active.getAttribute('aria-activedescendant') === element.id
        )
          return true
        active = active.shadowRoot?.activeElement
      }
      return false
    })
  })
  await check(itemsStep, async () => {
    const visible = await Promise.all(
      ['Rename', 'Duplicate', 'Archive'].map((name) =>
        attachedAndPainted(item(name)),
      ),
    )
    return visible.every(Boolean)
  })
  if (!focused) note('blockedChecks', { [activationStep]: focusStep })
  await check(
    activationStep,
    async () => {
      if (!focused) return false
      const status = page
        .locator('[role="status"], output, [aria-live]')
        .filter({ hasText: /\bDuplicate\b/i, visible: true })
        .or(
          page
            .getByText(/\bDuplicate (?:chosen|selected)\b/i)
            .filter({ visible: true }),
        )
      const previous = new Set(await status.allInnerTexts())
      await page.keyboard.press('Enter')
      const changed = previous.size
        ? status.filter({
            hasNotText: new RegExp(
              `^(?:${[...previous].map((text) => RegExp.escape(text.trim())).join('|')})$`,
            ),
          })
        : status
      await changed.first().waitFor({ state: 'visible', timeout: 1000 })
      return true
    },
    focused
      ? activationStep
      : `${activationStep} could not be checked because Duplicate did not receive focus.`,
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTriggeredMenu(
    page,
    checkAntaComponent,
    await actionsTrigger(page),
    page.getByRole('menuitem', { name: 'Duplicate', exact: true }),
    'Anta Project actions menu',
  )
  return failures()
}
