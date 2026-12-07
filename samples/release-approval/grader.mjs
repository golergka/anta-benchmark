// Check the release workflow and its library-backed controls.

export async function behavior({ page, check, failures }) {
  const button = (name) => page.getByRole('button', { name, exact: true })
  const phase = (name) =>
    page
      .getByRole('tab', { name: new RegExp(`^${name}(?:\\s|$)`) })
      .or(button(name))
  await check(
    'locked phases',
    async () =>
      (await phase('Verify').isDisabled()) &&
      (await phase('Publish').isDisabled()),
  )
  await check('preparation unlocks verification', async () => {
    await button('Complete preparation').click()
    return await button('Fail verification').isVisible()
  })
  await check('failed verification persists on revisit', async () => {
    await button('Fail verification').click()
    await phase('Prepare').click()
    return await page
      .getByText('Verification failed', { exact: true })
      .isVisible()
  })
  await check('review shows issue', async () => {
    await button('Review').click()
    return await page
      .getByText(
        /^(?:Review the verification issue before publishing\.|Issue details)$/i,
      )
      .isVisible()
  })
  await check('completed preparation persists', async () => {
    await phase('Verify').click()
    await button('Fail verification').waitFor({ state: 'visible' })
    return (
      (await phase('Publish').isDisabled()) &&
      (await button('Fail verification').isVisible())
    )
  })
  await check(
    'confirmation closes with Escape and restores focus',
    async () => {
      await button('Pass verification').click()
      await button('Publish release').click()
      const dialog = page.getByRole('dialog', {
        name: /^(?:Confirm publication|Publish this release\?)$/i,
      })
      await dialog.waitFor({ state: 'visible' })
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
      return await button('Publish release').evaluate(
        (element) =>
          element === document.activeElement ||
          element.contains(document.activeElement),
      )
    },
  )
  await check('confirmation publishes', async () => {
    await button('Publish release').click()
    await button('Confirm publication').click()
    return await page
      .getByText(/^Release published(?: successfully\.)?$/i)
      .filter({ visible: true })
      .first()
      .isVisible()
  })
  return failures()
}

export async function use({
  page,
  checkAntaComponent,
  isAntaStyle,
  requireUse,
  failures,
}) {
  await requireUse('Anta progress sequence', () =>
    isAntaStyle(
      page.locator('a-steps').filter({ hasText: 'Prepare' }),
      'a-steps',
    ),
  )
  await page.getByRole('button', { name: 'Complete preparation' }).click()
  await page.getByRole('button', { name: 'Fail verification' }).click()
  await checkAntaComponent(
    page.locator('a-banner').filter({ hasText: 'Verification failed' }),
    'a-banner',
    'Anta verification notice',
  )
  await page.getByRole('button', { name: 'Pass verification' }).click()
  await checkAntaComponent(
    page.getByRole('button', { name: 'Publish release' }),
    'a-button',
    'Anta publication action',
  )
  await page.getByRole('button', { name: 'Publish release' }).click()
  await checkAntaComponent(
    page.locator('a-dialog').filter({ hasText: 'Publish this release?' }),
    'a-dialog',
    'Anta publication confirmation',
  )
  return failures()
}
