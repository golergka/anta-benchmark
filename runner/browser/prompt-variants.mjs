// Exercise named choices and locate chart graphics in the richer versions of sample prompts.

import png from '/opt/benchmark/node_modules/pngjs/lib/png-sync.js'

export function variantLevel() {
  return Number(process.env.ANTA_GRADER_CONTEXT_LEVEL ?? 0)
}

export async function chooseNamedOption(page, name, picker) {
  const native = page
    .locator('select')
    .filter({ visible: true })
    .filter({
      has: page.locator('option').and(page.getByText(name, { exact: true })),
    })
  if (await native.count()) {
    await native.selectOption({ label: name })
    return
  }
  const action = [
    'button',
    'link',
    'tab',
    'radio',
    'option',
    'menuitem',
    'menuitemradio',
    'checkbox',
  ]
    .map((role) => page.getByRole(role, { name, exact: true }))
    .reduce((a, b) => a.or(b))
  const text = page.getByText(name, { exact: true }).filter({ visible: true })
  if (!(await action.count()) && !(await text.count()) && picker) {
    const trigger = page
      .getByRole('combobox', { name: picker })
      .or(page.getByRole('button', { name: picker }))
    await trigger.click()
  }
  const choice = (await action.count()) ? action : text
  await choice.click()
}

export async function hasChartBelow(label, title) {
  const candidates = await label.evaluateHandle((node, heading) => {
    const isPainted = (element) =>
      element.checkVisibility({
        visibilityProperty: true,
        opacityProperty: true,
      }) &&
      element.getBoundingClientRect().width > 0 &&
      element.getBoundingClientRect().height > 0
    const candidates = [
      'svg',
      'canvas',
      'img',
      '[role="img"]',
      'a-plot-surface',
      '[aria-roledescription*="chart" i]',
      '[aria-label*="chart" i]',
      '[aria-label*="trend" i]',
      '[class*="chart" i]',
      '[class*="sparkline" i]',
    ].join(',')
    const labelBottom = node.getBoundingClientRect().bottom
    for (
      let parent = node.parentElement;
      parent;
      parent = parent.parentElement
    ) {
      if (!parent.textContent.includes(heading)) continue
      const charts = [...parent.querySelectorAll(candidates)]
        .filter(
          (el) => isPainted(el) && !el.closest('button,[role=button],a-button'),
        )
        .filter((el) => el.getBoundingClientRect().top >= labelBottom - 2)
      if (
        parent.textContent.includes('Request volume') &&
        parent.textContent.includes('Latency')
      ) {
        const rect = node.getBoundingClientRect()
        return charts.filter((el) => {
          const box = el.getBoundingClientRect()
          return box.right > rect.left && box.left < rect.right
        })
      }
      if (charts.length) return charts
      // A sibling card elsewhere on the page cannot supply this card's chart.
      if (parent.matches('a-card,article,section,[role=region]')) return []
    }
    return []
  }, title)
  const elements = await candidates.getProperties()
  try {
    for (const chart of elements.values()) {
      // Read the painted interior so an empty, sized placeholder earns no credit.
      const { data, width, height } = png.read(
        await chart
          .asElement()
          .screenshot({ animations: 'disabled', scale: 'css' }),
      )
      const inset = width > 4 && height > 4 ? 1 : 0
      const first = 4 * (inset * width + inset)
      for (let y = inset; y < height - inset; y++) {
        for (let x = inset; x < width - inset; x++) {
          const offset = 4 * (y * width + x)
          if (
            [0, 1, 2].some(
              (channel) =>
                Math.abs(data[offset + channel] - data[first + channel]) >= 4,
            )
          )
            return true
        }
      }
    }
    return false
  } finally {
    await Promise.all(
      [...elements.values(), candidates].map((handle) => handle.dispose()),
    )
  }
}
