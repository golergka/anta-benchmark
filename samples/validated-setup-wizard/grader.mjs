// Grade validation and state preservation in a controlled setup flow.
import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'
import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'
import { selectionField } from '../../runner/browser/select-field.mjs'

export async function behavior({ page, check, failures }) {
  const name = labeledInput(page, /^project name$/i)
  const next = page.getByRole('button', { name: 'Continue' })
  const back = page.getByRole('button', { name: 'Back' })
  const details = page
    .getByRole('tab', { name: /^Details\b/i })
    .or(page.getByRole('button', { name: /^Details\b/i }))
  const east = page.getByRole('radio', { name: /^East\b/i })
  const regionControl = east
    .or(page.getByRole('combobox', { name: /region/i }))
    .or(
      page
        .locator('a-input')
        .filter({ has: page.getByText('Region', { exact: true }) }),
    )
    .or(page.getByRole('heading', { name: /region/i }))
    .filter({ visible: true })
  const alert = (text) =>
    page.getByRole('alert').filter({ hasText: text }).first()
  const textVisible = (text) =>
    page.getByText(text).filter({ visible: true }).first().isVisible()
  await check('name required', async () => {
    await next.click()
    return (
      (await name.isVisible()) && (await alert(/project name/i).isVisible())
    )
  })
  await check('valid name advances', async () => {
    if (!(await name.isVisible())) await back.click()
    await name.fill('Atlas')
    await next.click()
    return !(await name.isVisible()) && (await regionControl.count()) > 0
  })
  await check(
    'completed phase marked',
    async () =>
      (await details
        .and(
          page.locator(
            '[data-step-state="completed"], [aria-label*="completed" i]',
          ),
        )
        .count()) > 0 ||
      (await details.getByText(/complete(?:d)?/i).count()) > 0,
  )
  await check('region required', async () => {
    await next.click()
    return (
      (await alert(/region|east.*west|west.*east/i).isVisible()) &&
      (await regionControl.count()) > 0
    )
  })
  await check('back preserves name', async () => {
    await back.click()
    return (await name.inputValue()) === 'Atlas'
  })
  await check('completed phase can be reopened', async () => {
    await next.click()
    await details.click()
    return (await name.isVisible()) && (await name.inputValue()) === 'Atlas'
  })
  await check('review and submission preserve data', async () => {
    if (await name.isVisible()) await next.click()
    if (await east.isVisible()) await east.click()
    else await selectionField(page, 'Region').choose('East')
    await next.click()
    const review =
      (await textVisible(/\bAtlas\b/)) && (await textVisible(/\bEast\b/i))
    await page.getByRole('button', { name: /^Submit\b/i }).click()
    return (
      review &&
      (await textVisible(/submitted|project created/i)) &&
      (await textVisible(/\bAtlas\b/)) &&
      (await textVisible(/\bEast\b/i))
    )
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  await requireUse('Expected Anta Select JSX composition.', () =>
    usesAntaJsx('Select'),
  )
  await checkAntaComponent(
    page.locator('a-steps a-tabs'),
    'a-tabs',
    'Anta Steps tabs',
  )
  await checkAntaComponent(
    page.locator('a-tabpanel').first(),
    'a-tabpanel',
    'Anta TabPanel',
  )
  await checkAntaInput(
    page,
    labeledInput(page, /^project name$/i),
    requireUse,
    checkAntaComponent,
    'Project name',
  )
  await checkAntaComponent(
    page.getByRole('button', { name: 'Continue' }),
    'a-button',
    'Anta Continue button',
  )
  await labeledInput(page, /^project name$/i).fill('Atlas')
  await page.getByRole('button', { name: 'Continue' }).click()
  await checkAntaComponent(
    page.locator('a-menu').first(),
    'a-menu',
    'Region Select menu',
  )
  return failures()
}
