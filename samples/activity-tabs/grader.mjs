// Grade whether submitted code meets the `Switch activity views without losing search` task.

import { checkTabStrip } from '../../runner/browser/control-ownership.mjs'

import { labeledInput } from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, failures }) {
  const search = labeledInput(page, /^Search activity$/i)
  const mentions = page.getByRole('tab', { name: /^Mentions$/i })
  const results = page.getByRole('listitem')
  const deploy = results.filter({ hasText: 'Deploy note' })
  const mention = results.filter({ hasText: 'Mention from Alex' })
  const selected = (tab) =>
    tab.evaluate(
      (element) =>
        element.matches(':state(selected),[selected]') ||
        element.getAttribute('aria-selected') === 'true',
    )
  await check('Existing search filters the default view', async () => {
    await search.fill('Deploy')
    return (
      (await deploy.first().isVisible()) && !(await mention.first().isVisible())
    )
  })
  await check('Tabs switch view and preserve the search term', async () => {
    await mentions.click()
    await mentions
      .and(
        page.locator(
          ':is(:state(selected), [selected], [aria-selected="true"])',
        ),
      )
      .waitFor({ timeout: 1200 })
    return (
      (await selected(mentions)) &&
      (await search.inputValue()) === 'Deploy' &&
      !(await deploy.first().isVisible())
    )
  })
  await check('Changing the search filters the new view', async () => {
    await search.fill('Alex')
    await mention.first().waitFor({ timeout: 1200 })
    return (
      (await mention.first().isVisible()) && !(await deploy.first().isVisible())
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkTabStrip(page, checkAntaComponent, ['Timeline', 'Mentions'])
  return failures()
}
