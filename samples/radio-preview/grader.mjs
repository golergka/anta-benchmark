// Grade whether submitted code meets the `Contact channel preview` task.

export async function behavior({ page, check, failures }) {
  const email = page.getByRole('radio', { name: /^email/i })
  const sms = page.getByRole('radio', { name: /^sms/i })
  const previewText = () =>
    page.evaluate(() => {
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
      )
      const text = []
      while (walker.nextNode()) {
        const node = walker.currentNode
        const element = node.parentElement
        if (!element || element.closest('a-radio-group, button, a-button'))
          continue
        if (
          !element.getClientRects().length ||
          getComputedStyle(element).visibility === 'hidden'
        )
          continue
        text.push(node.textContent)
      }
      return text.join(' ').replace(/\s+/g, ' ').trim()
    })
  const selected = (control) =>
    control.evaluate((el) =>
      el.matches(':state(selected), :checked, [aria-checked=true]'),
    )
  let initial = ''
  await check('starts with email', async () => {
    initial = await previewText()
    return /email/i.test(initial) && (await selected(email))
  })
  await check('selects sms', async () => {
    await sms.click()
    await page.waitForTimeout(100)
    const text = await previewText()
    return (await selected(sms)) && /sms/i.test(text) && text !== initial
  })
  await check('reset restores email', async () => {
    await page.getByRole('button', { name: 'Reset' }).click()
    await page.waitForTimeout(100)
    return (await selected(email)) && (await previewText()) === initial
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const group = page
    .locator('a-radio-group')
    .filter({ has: page.getByRole('radio', { name: /^email/i }) })
    .filter({ has: page.getByRole('radio', { name: /^sms/i }) })
  await checkAntaComponent(
    group,
    'a-radio-group',
    'Anta radio group for radio preview',
  )
  return failures()
}
