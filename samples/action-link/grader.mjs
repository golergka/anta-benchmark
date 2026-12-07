// Grade whether submitted code meets the `Password recovery in a sign-in form` task.

import { TimeoutError } from '../../runner/browser/browser.mjs'
import {
  checkAntaInput,
  labeledInput,
} from '../../runner/browser/input-field.mjs'
import { waitForContent } from '../../runner/browser/locators.mjs'

export async function behavior({ page, check, failures }) {
  const action = page
    .getByRole('button', { name: /forgot password/i })
    .or(page.getByRole('link', { name: /forgot password/i }))
    .filter({ visible: true })
  await page.evaluate(() => {
    sessionStorage.removeItem('form-interaction')
    for (const type of ['invalid', 'submit']) {
      document.addEventListener(
        type,
        () => sessionStorage.setItem('form-interaction', type),
        true,
      )
    }
  })
  const focusable = await check(
    'Password recovery action can receive keyboard focus',
    async () => {
      await action.focus()
      return action.evaluate(
        (element) => element.getRootNode().activeElement === element,
      )
    },
  )
  await check('Enter goes to the password reset page', async () => {
    if (!focusable) return false
    const [navigated] = await Promise.all([
      page
        .waitForURL((url) => url.pathname === '/reset', {
          timeout: 5000,
          waitUntil: 'commit',
        })
        .then(
          () => true,
          (error) => {
            if (error instanceof TimeoutError) return false
            throw error
          },
        ),
      page.keyboard.press('Enter'),
    ])
    return navigated
  })
  await check('Password recovery does not validate or submit the form', () =>
    page.evaluate(() => sessionStorage.getItem('form-interaction') === null),
  )
  return failures()
}

export async function use({
  page,
  isAnta,
  requireUse,
  checkAntaComponent,
  failures,
}) {
  const action = page
    .getByRole('button', { name: /forgot password/i })
    .or(page.getByRole('link', { name: /forgot password/i }))
    .filter({ visible: true })
  const emailName =
    /^(?:work )?e-?mail(?: address)?(?:\s*(?:\*|\(required\)))?$/i
  // A shared label row may place the recovery link alongside the Email text.
  const groupedEmailLabel = page.locator('[slot="label"]').filter({
    has: page.getByText(emailName).filter({ visible: true }),
  })
  const groupedEmail = page
    .locator('a-input')
    .filter({ has: groupedEmailLabel })
    .locator('[part~="input"]')
    .filter({ visible: true })
  const email = labeledInput(page, emailName).or(groupedEmail)
  await waitForContent(email)
  await checkAntaInput(
    page,
    email,
    requireUse,
    checkAntaComponent,
    'Email field',
  )
  const actionCount = await action.count()
  const actionUse =
    (await isAnta(action, 'a-button')) ||
    (actionCount === 1 &&
      (await action.evaluate((element) =>
        element.matches('a[data-anta][href]'),
      )))
  const found =
    actionCount === 1
      ? await action.evaluate(
          (element) =>
            `<${element.localName}>${element.hasAttribute('href') ? ' with href' : ' without href'}`,
        )
      : `${actionCount} matching controls`
  if (!actionUse) {
    if (actionCount === 1 && found.startsWith('<a-button>'))
      await checkAntaComponent(
        action,
        'a-button',
        'Anta Forgot password button',
      )
    else
      await requireUse(
        `Forgot password must be an Anta Button or an Anta-styled link with an href; found ${found}.`,
        () => false,
      )
  }
  return failures()
}
