// Grade whether submitted code meets the `Style an access removal action` task.

import { variantLevel } from '../../runner/browser/prompt-variants.mjs'

export async function behavior({ page, check, failures }) {
  const action = page
    .getByRole('button', { name: 'Remove access', exact: true })
    .filter({ visible: true })
  const confirmation = page
    .getByText('Confirm removal', { exact: true })
    .filter({ visible: true })

  if (variantLevel() === 8) {
    await check('Save changes confirms the save', async () => {
      await page
        .getByRole('button', { name: 'Save changes', exact: true })
        .click()
      return page.getByText('Changes saved', { exact: true }).isVisible()
    })
  }

  await check(
    'confirmation starts closed',
    async () => (await confirmation.count()) === 0,
  )
  await check('button opens the confirmation', async () => {
    await action.click()
    await confirmation.waitFor()
    return true
  })
  return failures()
}

export async function use({
  page,
  requireUse,
  checkAntaComponent,
  note,
  failures,
}) {
  const action = page
    .getByRole('button', { name: 'Remove access', exact: true })
    .filter({ visible: true })
  await checkAntaComponent(action, 'a-button', 'Anta Remove access button')
  if ((await action.count()) !== 1) return failures()
  const { tone, unsupportedTone } = await action.evaluate((node) => {
    const tone = node.getAttribute('tone')
    const namedTones = [
      'neutral',
      'brand',
      'critical',
      'info',
      'success',
      'warning',
    ]
    const unsupportedTone = Boolean(
      tone && !namedTones.includes(tone) && !CSS.supports('color', tone),
    )
    return { tone, unsupportedTone }
  })
  note('tone', tone)
  note('unsupportedTone', unsupportedTone)
  await requireUse(
    `Remove access must use tone=critical; found ${tone ?? 'no tone'}.`,
    () => tone === 'critical',
  )
  return failures()
}
