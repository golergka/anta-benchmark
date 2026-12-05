// Grade whether submitted code meets the `Selected-only switch tone` task.

export async function behavior({ page, check, failures }) {
  const target = page.getByRole('switch', { name: 'Security alerts' })
  const brand = page.getByRole('switch', { name: 'Email digest' })
  const neutral = page.getByRole('switch', { name: 'Product updates' })
  const colors = async (locator) =>
    locator.evaluate((el) => ({
      border: getComputedStyle(el, '::before').borderTopColor,
      thumb: getComputedStyle(el, '::after').backgroundColor,
      track: getComputedStyle(el, '::before').backgroundColor,
    }))
  await check(
    'starts off',
    async () => !(await target.evaluate((el) => el.checked)),
  )
  await check('off matches neutral', async () => {
    await page.mouse.move(0, 0)
    await page.waitForTimeout(250)
    const a = await colors(target),
      b = await colors(neutral)
    return a.border === b.border && a.thumb === b.thumb
  })
  await check('on matches brand', async () => {
    await target.click()
    await page.mouse.move(0, 0)
    await page.waitForTimeout(250)
    return (
      (await target.evaluate((el) => el.checked)) &&
      (await colors(target)).track === (await colors(brand)).track
    )
  })
  await check(
    'switches are independent',
    async () =>
      (await brand.evaluate((el) => el.checked)) &&
      !(await neutral.evaluate((el) => el.checked)),
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const target = page.getByRole('switch', { name: 'Security alerts' })
  await checkAntaComponent(target, 'a-switch', 'Anta switch for switch tone')
  return failures()
}
