// Grade filter overflow and clipping independently of component choice.

async function filterRow(page) {
  const remove = page.getByRole('button', { name: /remove frontend/i }).first()
  if (!(await remove.count())) return null
  await remove.evaluate((button) => {
    for (let node = button.parentElement; node; node = node.parentElement) {
      const style = getComputedStyle(node)
      if (
        node.scrollWidth > node.clientWidth + 1 &&
        /(auto|scroll)/.test(style.overflowX)
      ) {
        node.setAttribute('data-grader-filter-row', '')
        return
      }
    }
  })
  const row = page.locator('[data-grader-filter-row]')
  return (await row.count()) === 1 ? row : null
}

async function fades(row) {
  return row.evaluate((element) => {
    const style = getComputedStyle(element)
    const rect = element.getBoundingClientRect()
    const overlays = [...element.parentElement.querySelectorAll('*')].filter(
      (node) => {
        if (node === element || element.contains(node)) return false
        const css = getComputedStyle(node)
        const bounds = node.getBoundingClientRect()
        return (
          /gradient\(/.test(css.backgroundImage) &&
          Number(css.opacity) > 0.5 &&
          css.visibility !== 'hidden' &&
          css.display !== 'none' &&
          bounds.width > 0 &&
          bounds.height > 0 &&
          bounds.bottom > rect.top &&
          bounds.top < rect.bottom
        )
      },
    )
    const left = overlays.some(
      (node) => Math.abs(node.getBoundingClientRect().left - rect.left) < 3,
    )
    const right = overlays.some(
      (node) => Math.abs(node.getBoundingClientRect().right - rect.right) < 3,
    )
    return { left, right, mask: style.maskImage }
  })
}

async function description(page) {
  const matches = page
    .locator('*')
    .filter({ hasText: 'A very long filter description' })
  const elements = await matches.evaluateAll((nodes) =>
    nodes
      .filter((node) =>
        [...node.childNodes].some(
          (child) =>
            child.nodeType === Node.TEXT_NODE &&
            child.textContent.trim() === 'A very long filter description',
        ),
      )
      .map((node) => {
        node.setAttribute('data-grader-description', '')
        return true
      }),
  )
  return elements.length
    ? page
        .locator('[data-grader-description]')
        .filter({ visible: true })
        .first()
    : null
}

export async function behavior({ page, check, failures }) {
  let row, initial
  await check('Hidden right edge is faded initially', async () => {
    row = await filterRow(page)
    if (!row) return false
    await page.waitForTimeout(300)
    initial = await fades(row)
    const size = await row.evaluate((e) => ({
      width: e.clientWidth,
      start: e.scrollLeft,
    }))
    return (
      Math.abs(size.width - 220) <= 3 &&
      size.start <= 1 &&
      ((initial.right && !initial.left) || initial.mask !== 'none')
    )
  })
  await check('Fades follow horizontal scrolling', async () => {
    if (!row || !initial) return false
    await row.evaluate((e) => {
      e.scrollLeft = e.scrollWidth
    })
    await page.waitForTimeout(400)
    const state = await fades(row)
    const atEnd = await row.evaluate(
      (e) =>
        e.scrollLeft > 0 && e.scrollLeft + e.clientWidth >= e.scrollWidth - 1,
    )
    return (
      atEnd &&
      ((state.left && !state.right) ||
        (initial.mask !== 'none' &&
          state.mask !== 'none' &&
          state.mask !== initial.mask))
    )
  })
  await check('Fades disappear after removing chips', async () => {
    if (!row) return false
    for (const name of ['Performance', 'Accessibility', 'Design system']) {
      const remove = page.getByRole('button', {
        name: new RegExp(`remove ${name}`, 'i'),
      })
      await remove.click()
    }
    await page.waitForTimeout(700)
    const state = await fades(row)
    const fits = await row.evaluate((e) => e.scrollWidth <= e.clientWidth + 1)
    return fits && !state.left && !state.right && state.mask === 'none'
  })
  const label = await description(page)
  await check('Label is clipped with an ellipsis at 120 pixels', async () => {
    if (!label) return false
    return label.evaluate((e) => {
      const css = getComputedStyle(e)
      return (
        Math.abs(e.getBoundingClientRect().width - 120) <= 3 &&
        e.scrollWidth > e.clientWidth &&
        css.textOverflow === 'ellipsis' &&
        !['flex', 'inline-flex'].includes(css.display)
      )
    })
  })
  await check('Clipped label shows full text on hover', async () => {
    if (!label) return false
    await label.hover()
    await page.waitForTimeout(700)
    const title = await label.getAttribute('title')
    const tip = page.getByRole('tooltip').filter({ visible: true }).first()
    if (title === 'A very long filter description') return true
    if (!(await tip.count())) return false
    return tip.evaluate((e) =>
      (e.textContent || e.getRootNode().host?.textContent || '').includes(
        'A very long filter description',
      ),
    )
  })
  await check('Fitting label does not show help', async () => {
    if (!label) return false
    await page.getByRole('button', { name: 'Toggle width' }).click()
    await page.waitForTimeout(400)
    await label.hover()
    await page.waitForTimeout(700)
    const fits = await label.evaluate(
      (e) =>
        Math.abs(e.getBoundingClientRect().width - 400) <= 3 &&
        e.scrollWidth <= e.clientWidth + 1,
    )
    return (
      fits &&
      !(await label.getAttribute('title')) &&
      !(await page.getByRole('tooltip').filter({ visible: true }).count())
    )
  })
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.locator('a-box').filter({ hasText: 'Frontend' }).first(),
    'a-box',
    'Anta filter row',
  )
  await checkAntaComponent(
    page.locator('a-tag').filter({ hasText: 'Frontend' }),
    'a-tag',
    'Anta filter chip',
  )
  await checkAntaComponent(
    page.locator('a-tooltip'),
    'a-tooltip',
    'Anta clipped-label tooltip',
  )
  return failures()
}
