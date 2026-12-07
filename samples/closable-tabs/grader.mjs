// Grade whether submitted code meets the `Select and close tabs` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

import { optionalTimeout } from '../../runner/browser/interaction.mjs'
import {
  waitForContent,
  waitForVisible,
} from '../../runner/browser/locators.mjs'

const fileContents = { 'main.sql': 'SELECT 1;', 'schema.yml': 'version: 1' }
const sidebar =
  'aside, nav, [role="complementary"], [role="navigation"], [role="tree"], [data-sidebar], [class~="sidebar" i], [id="sidebar" i], [aria-label="Closed files" i]'
const outsideSidebar = `:not(:is(${sidebar}) *)`

function fileTab(page, file) {
  // Match filenames even when an icon or a nested close control contributes to the name.
  return page
    .getByRole('tab', {
      name: new RegExp('^' + file.replace('.', '\\.') + '(?![\\w.])', 'i'),
    })
    .filter({ visible: true })
}

function fileControl(page, file) {
  const name = new RegExp('^' + file.replace('.', '\\.') + '(?![\\w.])', 'i')
  return page
    .getByRole('button', { name })
    .or(
      page
        .getByText(file, { exact: true })
        .locator(
          'xpath=ancestor-or-self::*[self::button or @role="tab" or @role="button"][1]',
        ),
    )
    .and(page.locator(outsideSidebar))
    .filter({ visible: true })
    .first()
}

function closeControl(page, file, tab) {
  const name = new RegExp(
    '(?:close|dismiss|remove).*' +
      file.replace('.', '\\.') +
      '|' +
      file.replace('.', '\\.') +
      '.*(?:close|dismiss|remove)',
    'i',
  )
  const named = page.getByRole('button', { name })
  // Some editors label the button simply “Close”, next to its filename.
  const adjacent = tab
    .locator('xpath=..')
    .getByRole('button', { name: /^(?:close|dismiss|remove|×|✕|x)$/i })
  return named
    .or(adjacent)
    .and(page.locator(outsideSidebar))
    .filter({ visible: true })
    .first()
}

function openFileAction(page, file) {
  const name = new RegExp(
    `^(?:(?:reopen|open)(?: file)?[:\\s]+)?${file.replace('.', '\\.')}(?![\\w.])`,
    'i',
  )
  return page
    .getByRole('button', { name })
    .or(page.getByRole('link', { name }))
    .or(page.getByRole('treeitem', { name }))
    .or(page.getByRole('option', { name }))
    .filter({ visible: true })
}

async function reopenControl(page, file, other, otherTab) {
  const action = openFileAction(page, file)
  const inSidebar = action.and(page.locator(`:is(${sidebar}) *`))
  if (await inSidebar.count()) return inSidebar.first()
  // A visual sidebar can be an ordinary container with the separate file list.
  const fileList = page
    .locator('section, div, ul, ol, menu, [role="group"], [role="list"]')
    .filter({ has: action, hasNot: otherTab })
    .filter({ has: openFileAction(page, other) })
  return action.and(fileList.locator('*')).first()
}

async function closeFile(page, file, tab) {
  const close = closeControl(page, file, tab)
  if (!(await close.isVisible())) await tab.hover()
  await close.click()
  await tab.waitFor({ state: 'hidden', timeout: 1500 })
}

async function showsFile(page, file) {
  const other = Object.keys(fileContents).find((key) => key !== file)
  return optionalTimeout(async () => {
    await page.waitForFunction(
      ({ expected, unexpected }) => {
        const normalize = (raw) => raw.replace(/\s+/g, ' ').trim()
        const values = [
          normalize(document.body.innerText),
          ...[...document.querySelectorAll('textarea, input')]
            .filter((node) => node.checkVisibility())
            .map((node) => normalize(node.value)),
        ]
        return (
          values.some((value) => value.includes(expected)) &&
          !values.some((value) => value.includes(unexpected))
        )
      },
      { expected: fileContents[file], unexpected: fileContents[other] },
      { timeout: 1500 },
    )
    return true
  }, false)
}

export async function behavior({ page, check, reload, note, failures }) {
  const [first, second] = Object.keys(fileContents)
  await waitForContent(fileTab(page, first).or(fileControl(page, first)))
  const roleTabs = await Promise.all(
    Object.keys(fileContents).map((file) => fileTab(page, file).count()),
  )
  const findFile = (file) =>
    roleTabs.every((count) => count === 1)
      ? fileTab(page, file)
      : fileControl(page, file)
  await check('initial file content', () => showsFile(page, first))
  await check('pointer selects second file', async () => {
    await findFile(second).click()
    return showsFile(page, second)
  })
  for (const [key, from, to] of [
    ['ArrowRight', first, second],
    ['ArrowLeft', second, first],
  ]) {
    await reload()
    const start = findFile(from)
    const target = findFile(to)
    await check(key + ' navigates to neighboring file', async () => {
      await start.focus()
      if (!(await showsFile(page, from))) await page.keyboard.press('Enter')
      await page.keyboard.press(key)
      const focused = await target.evaluate((node) => {
        const active = node.getRootNode().activeElement
        return (
          active === node ||
          node.contains(active) ||
          active?.ariaActiveDescendantElement === node
        )
      })
      if (!focused) return false
      // Both automatic activation and the standard manual-activation tab pattern work.
      if (!(await showsFile(page, to))) await page.keyboard.press('Enter')
      return showsFile(page, to)
    })
  }
  for (const file of [first, second]) {
    await reload()
    const other = file === first ? second : first
    await check('close ' + file + ' keeps the other file open', async () => {
      await closeFile(page, file, findFile(file))
      return (
        (await findFile(other).isVisible()) && (await showsFile(page, other))
      )
    })
  }
  note('tabRolesAfterClose', await page.getByRole('tab').count())
  if (process.env.ANTA_GRADER_CONTEXT_LEVEL === '2') {
    await reload()
    await check('sidebar reopens a closed file with its content', async () => {
      const tab = findFile(first)
      const otherTab = findFile(second)
      await closeFile(page, first, tab)
      if (!(await showsFile(page, second))) return false
      await (await reopenControl(page, first, second, otherTab)).click()
      await waitForVisible(tab)
      // Reopening a file can restore its tab without immediately selecting it.
      if (!(await showsFile(page, first))) await tab.click()
      return (await otherTab.isVisible()) && (await showsFile(page, first))
    })
  }
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, [
    /^main\.sql\b/i,
    /^schema\.yml\b/i,
  ])
  return failures()
}
