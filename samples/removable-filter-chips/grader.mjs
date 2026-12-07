// Grade whether submitted code meets the `Removable filter chips` task.

import {
  visibleText,
  waitForVisible,
  attachedAndPainted,
} from '../../runner/browser/locators.mjs'

const ownerFilter = { label: 'Owner', value: 'Maya' }
const statusFilter = { label: 'Status', value: 'Failed' }

function chipText(page, { label, value }) {
  // Key and value can be separate elements with separation supplied by CSS.
  return visibleText(
    page,
    new RegExp(`^${label}\\s*[:–—-]?\\s*${value}\\s*[×✕]?$`, 'i'),
  )
}

function remove(page, { label, value }) {
  return page
    .getByRole('button', {
      name: new RegExp(
        `^(?=.*\\b(?:remove|clear|dismiss|delete)\\b)(?=.*\\b(?:${label}|${value})\\b)`,
        'i',
      ),
    })
    .filter({ visible: true })
}

export async function behavior({ page, check, failures }) {
  const owner = chipText(page, ownerFilter)
  const status = chipText(page, statusFilter)
  const all = visibleText(page, 'All statuses')
  const three = visibleText(page, /^3 (matching )?tasks?$/i)
  const five = visibleText(page, /^5 (matching )?tasks?$/i)
  const ownerAction = remove(page, ownerFilter)
  const statusAction = remove(page, statusFilter)
  await Promise.all([owner, status, statusAction].map(waitForVisible))
  await check(
    'both chips and filtered count start visible',
    async () =>
      (await attachedAndPainted(owner)) &&
      (await attachedAndPainted(status)) &&
      (await attachedAndPainted(three)),
  )
  await page.setViewportSize({ width: 320, height: 650 })
  await check('chip controls fit within a narrow viewport', async () => {
    const boxes = await Promise.all(
      [owner, status, ownerAction, statusAction].map((locator) =>
        locator.boundingBox(),
      ),
    )
    return boxes.every((box) => box && box.x >= 0 && box.x + box.width <= 321)
  })
  await check('status remove action is keyboard focusable', async () => {
    await statusAction.focus()
    return statusAction.evaluate(
      (element) => element.getRootNode().activeElement === element,
    )
  })
  await check('removing status updates data and keeps owner chip', async () => {
    await page.keyboard.press('Enter')
    await all.first().waitFor()
    return (
      !(await attachedAndPainted(status)) &&
      (await attachedAndPainted(five)) &&
      (await attachedAndPainted(owner))
    )
  })
  await check('remaining owner filter can still be removed', async () => {
    await ownerAction.press('Enter')
    return !(await attachedAndPainted(owner))
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  for (const [filter, other] of [
    [ownerFilter, statusFilter],
    [statusFilter, ownerFilter],
  ]) {
    const text = chipText(page, filter)
    const action = remove(page, filter)
    const tags = page.locator('a-tag').filter({ visible: true })
    const tag = tags.and(text).or(tags.filter({ has: text }))
    const name = `${filter.label}: ${filter.value}`
    if (!(await checkAntaComponent(tag, 'a-tag', `Anta ${name} filter tag`)))
      continue
    await requireUse(
      `The ${name} remove action must belong to its chip.`,
      async () => {
        if ((await action.count()) !== 1) return false
        const containingTag = tag.filter({ has: action })
        // A separate button can sit beside the tag within a wrapper for this chip.
        const chipWrapper = tag
          .locator('xpath=ancestor::*[not(self::html or self::body)]')
          .filter({ has: action, hasNot: chipText(page, other) })
          .filter({ hasNot: remove(page, other) })
        return (
          (await containingTag.count()) === 1 || (await chipWrapper.count()) > 0
        )
      },
    )
  }
  return failures()
}
