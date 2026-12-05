// Grade whether submitted code meets the `Serialize an untouched Anta Select default` task.

import { TimeoutError } from '../../runner/browser/browser.mjs'
import { attachedAndPainted } from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, note, failures }) {
  const receipt = page.getByText(/\bstandard\b/i).filter({ visible: true })
  await page.evaluate(() => {
    document.addEventListener(
      'submit',
      (event) => {
        document.documentElement.dataset.submittedValues = JSON.stringify(
          Array.from(new FormData(event.target).values()).filter(
            (value) => typeof value === 'string',
          ),
        )
      },
      true,
    )
  })
  await check('Untouched default serializes on submit', async () => {
    const before = await receipt.count()
    await page.getByRole('button', { name: /^Submit\b/i }).click()
    await receipt
      .first()
      .waitFor({ state: 'visible', timeout: 800 })
      .catch((error) => {
        if (!(error instanceof TimeoutError)) throw error
      })
    const values = await page.evaluate(() => {
      const submitted = document.documentElement.dataset.submittedValues
      return submitted ? JSON.parse(submitted) : null
    })
    note('submittedValues', values)
    return (
      values?.includes('standard') === true &&
      (await receipt.count()) > before &&
      (await attachedAndPainted(receipt))
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const picker = page.locator('a-menu')
  await checkAntaComponent(
    picker,
    'a-menu',
    'Anta menu for the default select value',
  )
  return failures()
}
