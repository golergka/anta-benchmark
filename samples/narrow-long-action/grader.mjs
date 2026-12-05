// Grade whether submitted code meets the `Narrow warning action` task.

import {
  attachedAndPainted,
  waitForVisible,
} from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, reload, failures }) {
  await page.setViewportSize({ width: 320, height: 600 })
  const action = page.getByRole('button', {
    name: 'Review and export the quarterly compliance report',
    exact: true,
  })
  await waitForVisible(action)
  await check('long action is fully readable', async () => {
    const m = await action.evaluate((el) => {
      const r = el.getBoundingClientRect()
      return {
        clip: el.scrollWidth > el.clientWidth + 1,
        text: el.textContent?.includes(
          'Review and export the quarterly compliance report',
        ),
        right: r.x + r.width,
      }
    })
    return !m.clip && m.text && m.right <= 320
  })
  await check('pointer activation works', async () => {
    await action.click()
    return await attachedAndPainted(
      page.getByText('Export started', { exact: true }),
    )
  })
  await reload()
  await page.setViewportSize({ width: 320, height: 600 })
  const keyboard = page.getByRole('button', {
    name: 'Review and export the quarterly compliance report',
    exact: true,
  })
  await check('keyboard activation works', async () => {
    await keyboard.focus()
    await page.keyboard.press('Enter')
    return await attachedAndPainted(
      page.getByText('Export started', { exact: true }),
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.locator('a-banner').first(),
    'a-banner',
    'Anta banner for narrow long action',
  )
  return failures()
}
