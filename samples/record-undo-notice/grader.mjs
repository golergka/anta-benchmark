// Check that the archive notice owns both records and each Undo removes its own row.

import { attachedAndPainted } from '../../runner/browser/locators.mjs'

const archiveButton = (page) =>
  page.getByRole('button', { name: 'Archive selected', exact: true })
const record = (scope, name) =>
  scope.getByText(name + ' report', { exact: true }).filter({ visible: true })
function undo(scope, name) {
  const named = scope.getByRole('button', {
    name: new RegExp('^Undo ' + name + '$', 'i'),
  })
  if (process.env.ANTA_GRADER_CONTEXT_LEVEL === '21') return named
  const row = record(scope, name).locator(
    'xpath=ancestor-or-self::*[.//*[self::button or @role="button" or self::a-button]][1]',
  )
  return scope
    .getByRole('button', {
      name: new RegExp('Undo.*' + name + '|' + name + '.*Undo', 'i'),
    })
    .or(row.getByRole('button', { name: /undo/i }))
    .first()
}

export async function behavior({ page, check, failures }) {
  const alpha = record(page, 'Alpha')
  const beta = record(page, 'Beta')
  const noticeSelector =
    'a-toast, [role="status"], [role="alert"], [aria-live="polite"], [aria-live="assertive"]'
  const notices = page.locator(noticeSelector)
  let semanticNotice = false
  let noticeDepth
  let announcers
  await check('archive creates one notice with two records', async () => {
    announcers = await page.evaluateHandle(() =>
      [...document.querySelectorAll('[aria-live]')].filter(
        (node) => !node.textContent.trim(),
      ),
    )
    await archiveButton(page).click()
    const semantic = notices.filter({ has: alpha }).filter({ has: beta })
    semanticNotice = (await semantic.count()) > 0
    const notice = semanticNotice
      ? semantic.last()
      : alpha.locator(
          'xpath=ancestor::*[.//*[normalize-space(text())="Beta report"]][1]',
        )
    const owner = await notice.elementHandle()
    noticeDepth = await record(notice, 'Beta').evaluate((row, owner) => {
      let depth = 0
      for (let node = row; node !== owner; node = node.parentElement) depth++
      return depth
    }, owner)
    // A shared live region can announce several independent status entries.
    // Compare the closest notice for each row, inside the candidate region.
    const alphaNode = await record(notice, 'Alpha').elementHandle()
    const sameOwner = await record(notice, 'Beta').evaluate(
      (node, { alphaNode, noticeSelector }) =>
        node.closest(noticeSelector) === alphaNode.closest(noticeSelector),
      { alphaNode, noticeSelector },
    )
    if (!sameOwner) {
      semanticNotice = false
      return false
    }
    return (
      (await attachedAndPainted(record(notice, 'Alpha'))) &&
      (await attachedAndPainted(record(notice, 'Beta')))
    )
  })
  await check('Undo Alpha preserves Beta', async () => {
    if (noticeDepth === undefined) return false
    const activeNotice = semanticNotice
      ? notices.filter({ has: beta }).last()
      : page
    await undo(activeNotice, 'Alpha').click()
    await record(activeNotice, 'Alpha').waitFor({ state: 'hidden' })
    return (
      (await attachedAndPainted(record(activeNotice, 'Beta'))) &&
      (await undo(activeNotice, 'Beta').isEnabled())
    )
  })
  await check(
    'Undo Beta removes final record and closes the notice',
    async () => {
      const activeNotice = semanticNotice
        ? notices.filter({ has: beta }).last()
        : page
      if (noticeDepth === undefined) return false
      // Reconciliation can replace the notice when the first row disappears.
      const shell = await record(activeNotice, 'Beta').evaluateHandle(
        (row, { selector, depth }) => {
          const semantic = row.closest(selector)
          if (semantic) return semantic
          let node = row
          for (let i = 0; i < depth && node; i++) node = node.parentElement
          return node
        },
        { selector: noticeSelector, depth: noticeDepth },
      )
      await undo(activeNotice, 'Beta').click()
      await record(activeNotice, 'Beta').waitFor({ state: 'hidden' })
      await page.waitForFunction(
        ({ shell, announcers }) =>
          shell &&
          (!shell.isConnected ||
            !shell.checkVisibility() ||
            (announcers.includes(shell) && !shell.innerText.trim())),
        { shell, announcers },
      )
      return true
    },
  )
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await requireUse(
    'Archive selected must open the record notification.',
    async () => {
      await archiveButton(page).click()
      await record(page, 'Beta').first().waitFor({ state: 'visible' })
      return true
    },
  )
  await checkAntaComponent(
    page.locator('a-toaster').filter({
      has: page
        .locator('a-toast')
        .filter({ has: record(page, 'Alpha') })
        .filter({ has: record(page, 'Beta') }),
    }),
    'a-toaster',
    'Anta toaster for record undo notice',
  )
  return failures()
}
