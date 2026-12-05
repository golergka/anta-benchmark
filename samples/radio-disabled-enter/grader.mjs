// Grade whether submitted code meets the `Disabled delivery choice and Enter submission` task.

export async function behavior({ page, check, note, failures }) {
  const standard = page.getByRole('radio', { name: 'Standard' })
  const express = page.getByRole('radio', { name: 'Express' })
  const receipt = page.getByRole('status')
  const selected = () =>
    page.locator('form').evaluate((form) => new FormData(form).get('delivery'))
  await check(
    'Standard starts selected',
    async () => (await selected()) === 'standard',
  )
  await check('ArrowDown skips disabled Express', async () => {
    const disabled = await express.isDisabled()
    await standard.focus()
    await page.keyboard.press('ArrowDown')
    await page.waitForFunction(
      () =>
        new FormData(document.querySelector('form')).get('delivery') ===
        'economy',
    )
    return disabled && (await selected()) === 'economy'
  })
  await check('Enter submits current RadioGroup FormData', async () => {
    await page.keyboard.press('Enter')
    note('receipt', await receipt.textContent())
    return await receipt
      .getByText('Delivery: economy', { exact: true })
      .isVisible()
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const group = page.locator('a-radio-group')
  await checkAntaComponent(
    group,
    'a-radio-group',
    'Anta radio group for radio disabled enter',
  )
  return failures()
}
