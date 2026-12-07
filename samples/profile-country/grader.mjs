// Grade whether submitted code meets the `Profile country trigger` task.

import { parseSubmittedJson } from '../../runner/browser/submission-data.mjs'

export async function behavior({ page, check, note, failures }) {
  const form = page.locator('form')
  const trigger = form.locator('a-input')
  await check('profile picker displays the initial country', async () =>
    (await trigger.evaluate((el) => el.value)).includes('Canada'),
  )
  await check('selection is visible', async () => {
    await form.locator('a-input').click()
    await page.getByText('Japan', { exact: true }).last().click()
    await page.waitForFunction(() =>
      document.querySelector('form a-input')?.value?.includes('Japan'),
    )
    return (await trigger.evaluate((el) => el.value)).includes('Japan')
  })
  await check('save submits the selected country code', async () => {
    await page.getByRole('button', { name: 'Save' }).click()
    const saved = await page.locator('output').textContent()
    note('saved', saved)
    return parseSubmittedJson(saved, null)?.country === 'jp'
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const form = page.locator('form')
  const select = form.locator('a-menu')
  await checkAntaComponent(select, 'a-menu', 'Anta menu for profile country')
  return failures()
}
