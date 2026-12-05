// Grade whether submitted code meets the `Dismiss a notice` task.

import { TimeoutError } from '../../runner/browser/browser.mjs'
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
      await notice
        .first()
        .waitFor({ state: 'hidden', timeout: 1500 })
        .catch((error) => {
          if (!(error instanceof TimeoutError)) throw error
        })
      return !(await attachedAndPainted(notice))
    })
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
