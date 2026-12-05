// Grade whether submitted code meets the `Copy formatted release notes` task.

export async function behavior({ page, check, note, failures }) {
  await page.evaluate(() => {
    window.__copiedHtml = ''
    window.__copiedPlain = ''
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        write: async (items) => {
          window.__copiedHtml = await (
            await items[0].getType('text/html')
          ).text()
          window.__copiedPlain = await (
            await items[0].getType('text/plain')
          ).text()
        },
        writeText: async (text) => {
          window.__copiedPlain = text
        },
      },
    })
  })
  const button = page.getByRole('button', { name: 'Copy release' })
  await check('existing copy format control remains', async () =>
    page.getByRole('button', { name: 'Copy format' }).isVisible(),
  )
  await check('copies release text', async () => {
    await button.click()
    await page.waitForTimeout(100)
    const text = await page.evaluate(() => window.__copiedPlain)
    note('copiedPlain', text)
    return (
      text.includes('Spring release') &&
      text.includes('search') &&
      text.includes('reports') &&
      !text.includes('Copy format')
    )
  })
  await check('preserves formatting', async () => {
    const html = await page.evaluate(() => window.__copiedHtml)
    note('copiedHtml', html)
    return (
      /<strong\b[^>]*>New<\/strong>/i.test(html) &&
      /<em\b[^>]*>faster<\/em>/i.test(html) &&
      !html.includes('Copy format')
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const button = page.getByRole('button', { name: 'Copy release' })
  await checkAntaComponent(
    button.locator('a-copy'),
    'a-copy',
    'Anta copy for copy formatted',
  )
  return failures()
}
