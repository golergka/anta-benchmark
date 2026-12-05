// Grade whether submitted code meets the `Save a draft with Enter and publish explicitly` task.

import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, note, reload, failures }) {
  const field = labeledInput(page, 'Title')
  const status = page.getByRole('status')
  await check('Enter uses default draft submitter', async () => {
    await field.fill('Release notes')
    await field.press('Enter')
    note('after Enter', await status.textContent())
    return status.getByText('Draft: Release notes', { exact: true }).isVisible()
  })
  await reload()
  await check('explicit publish remains publish', async () => {
    await field.fill('Final release')
    await page.getByRole('button', { name: 'Publish' }).click()
    return status
      .getByText('Published: Final release', { exact: true })
      .isVisible()
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const field = labeledInput(page, 'Title')
  await checkAntaInput(
    page,
    field,
    requireUse,
    checkAntaComponent,
    'Title field',
  )
  return failures()
}
