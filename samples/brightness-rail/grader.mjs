// Grade whether submitted code meets the `Brightness slider` task.

export async function behavior({ page, check, failures }) {
  const slider = page.getByRole('slider', { name: 'Brightness' })
  const host = page
    .locator('a-slider')
    .and(slider)
    .or(page.locator('a-slider').filter({ has: slider }))
  const value = () =>
    slider.evaluate((el) =>
      Number(el.value ?? el.getAttribute('aria-valuenow')),
    )
  await check('starts at 20', async () => (await value()) === 20)
  await check('keyboard adjusts brightness', async () => {
    const before = await value()
    await slider.press('ArrowRight')
    await page.waitForTimeout(100)
    return (await value()) > before
  })
  await check('clicking the bar jumps', async () => {
    const bar =
      (await host.count()) === 1 ? host.locator('[part~="control"]') : slider
    const box = await bar.boundingBox()
    if (!box) return false
    await page.mouse.click(box.x + box.width * 0.8, box.y + box.height / 2)
    await page.waitForTimeout(100)
    return (await value()) >= 70
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const slider = page.getByRole('slider', { name: 'Brightness' })
  const host = page
    .locator('a-slider')
    .and(slider)
    .or(page.locator('a-slider').filter({ has: slider }))
  await checkAntaComponent(host, 'a-slider', 'Anta slider for brightness rail')
  return failures()
}
