// Grade whether submitted code meets the `Export the active report view` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

import { setTimeout as delay } from 'node:timers/promises'
import {
  attachedAndPainted,
  visibleText,
  waitForVisible,
} from '../../runner/browser/locators.mjs'

const viewNames = /\b(?:Overview|Export[\s-]*log)\b/gi

async function exportReceipt(page, view, activate, earlierReceipt = []) {
  const text = page
    .getByText(new RegExp(viewNames.source, 'i'))
    .filter({ visible: true })
  const read = () =>
    text.evaluateAll((nodes, pattern) => {
      const name = new RegExp(pattern, 'i')
      return nodes
        .map((node) => node.innerText?.replace(/\s+/g, ' ').trim())
        .filter((value) => value && name.test(value))
    }, viewNames.source)
  const before = await read()
  await activate()
  const deadline = Date.now() + 1200
  do {
    const previous = [...before]
    // The selected tab and report already name the view. Require a new record.
    const after = await read()
    const changes = after.filter((value) => {
      const index = previous.indexOf(value)
      if (index === -1) return true
      previous.splice(index, 1)
      return false
    })
    const recorded = changes.flatMap((value) =>
      Array.from(value.matchAll(viewNames), ([name]) =>
        name.toLowerCase().replace(/[\s-]/g, ''),
      ),
    )
    // An export may mention its destination too. The view names in the receipt
    // still have to distinguish this export from the one in the other view.
    if (recorded.includes(view) && recorded.join() !== earlierReceipt.join())
      return recorded
    await delay(50)
  } while (Date.now() < deadline)
  return []
}

export async function behavior({ page, check, note, failures }) {
  const overview = page.getByRole('tab', { name: /^Overview$/i })
  const log = page.getByRole('tab', { name: /^Export log$/i })
  const exportName = { name: /^Export(?: current)?(?: report)?$/i }
  const exportButton = page
    .getByRole('button', exportName)
    .or(page.getByRole('link', exportName))
    .filter({ visible: true })
  const overviewReport = page
    .getByRole('heading', { name: /^Overview$/i })
    .or(visibleText(page, 'Overview report'))
  const logReport = page
    .getByRole('heading', { name: /^Export log$/i })
    .or(visibleText(page, 'Export log report'))
  const selected = (locator) =>
    locator.evaluate(
      (element) =>
        element.getAttribute('aria-selected') === 'true' ||
        element.matches(':state(selected),[selected]'),
    )
  const overviewSelected = await check(
    'Overview starts selected',
    async () =>
      (await attachedAndPainted(overviewReport)) && (await selected(overview)),
  )
  let pointerReceipt = []
  await check('Pointer export records the current view', async () => {
    if (!overviewSelected) return false
    pointerReceipt = await exportReceipt(page, 'overview', () =>
      exportButton.click(),
    )
    return pointerReceipt.length > 0
  })
  const logSelected = await check(
    'Selecting Export log updates the report',
    async () => {
      await log.click()
      await waitForVisible(logReport)
      return (
        (await attachedAndPainted(logReport)) &&
        (await selected(log)) &&
        !(await attachedAndPainted(overviewReport))
      )
    },
  )
  await check('Keyboard export records the current view', async () => {
    if (!logSelected) return false
    const keyboardReceipt = await exportReceipt(
      page,
      'exportlog',
      () => exportButton.press('Enter'),
      pointerReceipt,
    )
    return keyboardReceipt.length > 0
  })
  const blocked = {}
  if (!overviewSelected)
    blocked['Pointer export records the current view'] =
      'Overview starts selected'
  if (!logSelected)
    blocked['Keyboard export records the current view'] =
      'Selecting Export log updates the report'
  if (Object.keys(blocked).length) note('blockedChecks', blocked)
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, ['Overview', 'Export log'])
  return failures()
}
