// Grade whether submitted code meets the `Dismiss a notice` task.

import {
  variantLevel,
  chooseNamedOption,
} from '../../runner/browser/prompt-variants.mjs'

import { optionalTimeout } from '../../runner/browser/interaction.mjs'
import {
  visibleText,
  waitForContent,
  attachedAndPainted,
} from '../../runner/browser/locators.mjs'

function controls(page) {
  return {
    notice: visibleText(page, 'Example notice'),
    dismiss: page
      .getByRole('button', { name: 'Dismiss', exact: true })
      .filter({ visible: true }),
  }
}

export async function behavior({ page, reload, check, failures }) {
  const { notice, dismiss } = controls(page)

  for (const action of ['pointer', 'Enter']) {
    if (action === 'Enter') await reload()
    await waitForContent(notice)
    await check(
      `${action}: starts with notice and Dismiss visible`,
      async () =>
        (await attachedAndPainted(notice)) &&
        (await attachedAndPainted(dismiss)),
    )
    await check(`${action}: dismisses notice`, async () => {
      if (
        !(await attachedAndPainted(notice)) ||
        !(await attachedAndPainted(dismiss))
      )
        return false
      const button = dismiss.first()
      if (action === 'pointer') {
        await button.click()
      } else {
        if (!(await button.evaluate((element) => element.tabIndex >= 0)))
          return false
        await button.focus()
        if (
          !(await button.evaluate(
            (element) => element.getRootNode().activeElement === element,
          ))
        )
          return false
        await page.keyboard.press('Enter')
      }
      await optionalTimeout(
        () => notice.first().waitFor({ state: 'hidden', timeout: 1500 }),
        undefined,
      )
      return !(await attachedAndPainted(notice))
    })
  }

  const level = variantLevel()
  const shown = (name) => attachedAndPainted(visibleText(page, name))
  if (level === 1 || level === 2) {
    await check(
      'System overview and Refresh restore the dismissed notice',
      async () => {
        if (!(await shown('System overview'))) return false
        await chooseNamedOption(page, 'Refresh')
        return shown('Example notice')
      },
    )
  }
  if (level === 4) {
    for (const [action, message] of [
      ['Huddle', 'Huddles are a preview'],
      ['More channel options', 'Channel options are a preview'],
    ]) {
      await check(action + ' still works after dismissal', async () => {
        await chooseNamedOption(page, action)
        return shown(message)
      })
    }
  }
  if (level === 5) {
    await reload()
    const link = page.getByRole('link', { name: 'View details' })
    await check(
      'View details reveals Service details and preserves the notice',
      async () => {
        await link.click()
        const target = visibleText(page, 'Service details')
        return (
          (await target.evaluate((el) => {
            const box = el.getBoundingClientRect()
            return box.bottom > 0 && box.top < innerHeight
          })) && (await shown('Example notice'))
        )
      },
    )
    await check('Dismissing hides the whole notice strip', async () => {
      await dismiss.click()
      return !(await link.isVisible()) && !(await shown('Example notice'))
    })
  }
  if (level === 6) {
    await check(
      'Delivery schedule and Monday delivery survive dismissal',
      async () =>
        (await shown('Delivery schedule')) && (await shown('Monday delivery')),
    )
  }

  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const { notice, dismiss } = controls(page)
  const banner = page
    .locator('a-banner')
    .filter({ has: notice })
    .filter({ has: dismiss })
  if (
    await checkAntaComponent(
      banner,
      'a-banner',
      'Anta Banner containing Example notice and Dismiss',
    )
  ) {
    const observation = await banner.evaluateHandle((node) => {
      const observation = { requested: false }
      node.addEventListener(
        'statechange',
        (event) => {
          if (event.target === node && event.detail?.next === 'closed')
            observation.requested = true
        },
        { capture: true },
      )
      return observation
    })
    try {
      await requireUse(
        'The Anta Banner dismiss action did not request the closed state.',
        async () => {
          await dismiss.first().click()
          return observation.evaluate((record) => record.requested)
        },
      )
    } finally {
      await observation.dispose()
    }
  }
  return failures()
}
