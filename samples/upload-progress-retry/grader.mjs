// Grade the upload feedback sequence and retry behavior.
import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'
export async function behavior({ page, check, failures }) {
  await page.getByLabel('Choose file').setInputFiles({
    name: 'report.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('report'),
  })
  await check('preparation is shown', async () => {
    await page.getByRole('button', { name: 'Upload', exact: true }).click()
    return page
      .getByRole('progressbar', { name: /prepar/i })
      .or(page.getByText(/^Preparing\b/i))
      .filter({ visible: true })
      .first()
      .isVisible()
  })
  const percentage = page
    .getByText(/^(?:40|80)\s*%$/)
    .filter({ visible: true })
    .first()
  await check('transfer percentage is shown', async () => {
    await percentage.waitFor({ state: 'visible' })
    return true
  })
  await check('failure offers retry', async () => {
    await page.getByText('Upload failed').waitFor({ state: 'visible' })
    return page.getByRole('button', { name: 'Retry' }).isVisible()
  })
  await check('retry shows transfer percentage again', async () => {
    await page.getByRole('button', { name: 'Retry' }).click()
    await percentage.waitFor({ state: 'visible' })
    return true
  })
  await check('retry completes once', async () => {
    await page.getByText('Upload complete').waitFor({ state: 'visible' })
    return (await page.getByText('Upload complete').count()) === 1
  })
  await check('completion can be dismissed', async () => {
    await page.getByRole('button', { name: 'Dismiss' }).click()
    await page.getByText('Upload complete').waitFor({ state: 'hidden' })
    return true
  })
  return failures()
}
export async function use({ page, requireUse, checkAntaComponent, failures }) {
  await requireUse('Expected Anta Toast JSX composition.', () =>
    usesAntaJsx('Toast'),
  )
  await page.getByLabel('Choose file').setInputFiles({
    name: 'report.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('report'),
  })
  await page.getByRole('button', { name: 'Upload', exact: true }).click()
  await checkAntaComponent(
    page.locator('a-loader'),
    'a-loader',
    'Preparation Loader',
  )
  await page.locator('a-progress').waitFor({ state: 'visible' })
  await checkAntaComponent(
    page.locator('a-progress'),
    'a-progress',
    'Transfer Progress',
  )
  await page.getByText('Upload failed').waitFor({ state: 'visible' })
  await checkAntaComponent(
    page.locator('a-banner'),
    'a-banner',
    'Failure Banner',
  )
  await checkAntaComponent(
    page.getByRole('button', { name: 'Retry' }),
    'a-button',
    'Retry Button',
  )
  await page.getByRole('button', { name: 'Retry' }).click()
  await page.locator('a-toast').waitFor({ state: 'visible' })
  await checkAntaComponent(
    page.locator('a-toast'),
    'a-toast',
    'Completion Toast',
  )
  await checkAntaComponent(
    page.locator('a-toaster'),
    'a-toaster',
    'Completion Toaster',
  )
  return failures()
}
