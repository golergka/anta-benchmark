// Grade whether submitted code meets the `Focus the remaining tab after close` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

import { waitForVisible } from '../../runner/browser/locators.mjs'
const tab = (page, name) =>
  page
    .getByRole('tab', { name: new RegExp(`${name.replace('.', '\\.')}$`) })
    .or(page.getByRole('button', { name, exact: true }))
    .filter({ visible: true })

export async function behavior({ page, check, failures }) {
  const readme = tab(page, 'README.md'),
    query = tab(page, 'query.sql')
  await waitForVisible(readme)
  await check(
    'Both files and initial content are visible',
    async () =>
      (await readme.isVisible()) &&
      (await query.isVisible()) &&
      ((await page
        .getByRole('heading', { name: 'README.md', exact: true })
        .count()) === 1 ||
        (await page
          .getByRole('tabpanel', { name: 'README.md', exact: true })
          .count()) === 1),
  )
  await check('Closing the active file shows the remaining file', async () => {
    await readme.focus()
    await page.getByRole('button', { name: 'Close README.md' }).press('Enter')
    return (
      !(await readme.isVisible()) &&
      (await query.isVisible()) &&
      ((await page
        .getByRole('heading', { name: 'query.sql', exact: true })
        .count()) === 1 ||
        (await page
          .getByRole('tabpanel', { name: 'query.sql', exact: true })
          .count()) === 1)
    )
  })
  await check(
    'Focus moves to the remaining file tab after keyboard close',
    async () => query.evaluate((el) => el.getRootNode().activeElement === el),
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, [
    /README\.md$/i,
    /query\.sql$/i,
  ])
  return failures()
}
