// Grade whether submitted code meets the `Submit default and changed invoice terms` task.

import { attachedAndPainted } from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const form = page.locator('form')
  const native = form
    .locator('select')
    .filter({ has: page.locator('option').filter({ hasText: /^Net 60$/i }) })
  const submit = page.getByRole('button', {
    name: 'Submit invoice',
    exact: true,
  })
  const receipt = page
    .locator('output, [role="status"], [aria-live]')
    .filter({ visible: true })
    .first()
  await check('untouched Net 30 submits net30', async () => {
    await submit.click()
    await receipt.waitFor({ state: 'visible', timeout: 1000 })
    return (
      /net30/i.test(await receipt.textContent()) &&
      (await attachedAndPainted(receipt))
    )
  })
  await check('changed Net 60 submits net60', async () => {
    if (await native.count()) {
      await native.selectOption({ label: 'Net 60' })
    } else {
      await form.locator('a-input').filter({ visible: true }).last().click()
      const option = page
        .getByText('Net 60', { exact: true })
        .filter({ visible: true })
        .last()
      await option.click()
    }
    await submit.click()
    await page.waitForFunction(
      () =>
        [
          ...document.querySelectorAll('output, [role="status"], [aria-live]'),
        ].some((el) => /net60/i.test(el.textContent)),
      null,
      { timeout: 1000 },
    )
    return /net60/i.test(await receipt.textContent())
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const form = page.locator('form')
  const select = form.locator('a-menu')
  await checkAntaComponent(select, 'a-menu', 'Anta menu for invoice terms')
  return failures()
}
