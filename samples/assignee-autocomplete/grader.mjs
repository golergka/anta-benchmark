// Grade keyboard suggestion selection, free text, and reset in the assignment form.

import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'

import { usesAntaJsx } from '../../runner/browser/anta-jsx.mjs'

export async function behavior({ page, check, failures }) {
  const input = labeledInput(page, /^Assignee$/i)
  await check(
    'Keyboard skips unavailable suggestion and accepts Casey',
    async () => {
      await input.fill('')
      await input.press('ArrowDown')
      await input.press('ArrowDown')
      await input.press('Enter')
      const field = await input.elementHandle()
      try {
        await page.waitForFunction(
          (element) => element.value === 'Casey',
          field,
          {
            timeout: 1200,
          },
        )
        return true
      } finally {
        await field.dispose()
      }
    },
  )
  await check('Free text can be submitted', async () => {
    await input.fill('Morgan')
    await page.getByRole('button', { name: /^Assign$/i }).click()
    return page
      .getByText(/Morgan/)
      .filter({ visible: true })
      .count()
      .then((n) => n > 0)
  })
  await check('Reset restores the initial assignee', async () => {
    await page.getByRole('button', { name: /^Reset$/i }).click()
    return (await input.inputValue()) === 'Alex'
  })
  return failures()
}

export async function use({ page, checkAntaComponent, requireUse, failures }) {
  await checkAntaInput(
    page,
    labeledInput(page, /^Assignee$/i),
    requireUse,
    checkAntaComponent,
    'assignee field',
  )
  await checkAntaComponent(
    page.locator('a-menu').first(),
    'a-menu',
    'Anta suggestion menu',
  )
  await checkAntaComponent(
    page.getByRole('button', { name: /^Assign$/i }),
    'a-button',
    'Anta Assign button',
  )
  await requireUse('Expected Anta InputAutocomplete for this control.', () =>
    usesAntaJsx('InputAutocomplete'),
  )

  return failures()
}
