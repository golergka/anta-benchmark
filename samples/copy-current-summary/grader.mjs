// Grade whether submitted code meets the `Copy the current result summary` task.

export async function behavior({ page, check, note, failures }) {
  await page.evaluate(() => {
    window.__copiedHtml = ''
    window.__copiedPlain = ''
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        write: async (items) => {
          const item = items[0]
          if (item.types.includes('text/plain')) {
            window.__copiedPlain = await (
              await item.getType('text/plain')
            ).text()
          }
          if (item.types.includes('text/html')) {
            window.__copiedHtml = await (await item.getType('text/html')).text()
          }
        },
        writeText: async (text) => {
          window.__copiedPlain = text
        },
      },
    })
  })
  const refresh = page.getByRole('button', {
    name: 'Refresh result',
    exact: true,
  })
  const copy = page.getByRole('button', { name: 'Copy summary', exact: true })
  const exactCopy = process.env.ANTA_GRADER_CONTEXT_LEVEL === '21'
  const summary = () =>
    copy.evaluate((button) => {
      const controls = 'button,a-button,[role="button"]'
      const text = (node) => node?.textContent.trim().replace(/\s+/g, ' ') || ''
      const visible = (node) =>
        !node.closest(controls) && node.checkVisibility()
      const find = (root, selector) =>
        [...root.querySelectorAll(selector)].filter(visible)
      // Walk out from the action to its nearest summary. Within a card that also
      // has a title, the body heading and explanation share the smallest region.
      const card = button.closest('a-card,article,section,[role="region"]')
      for (
        let root = card ?? button.parentElement;
        root;
        root = card ? null : root.parentElement
      ) {
        const headings = find(
          root,
          'h1,h2,h3,h4,h5,h6,[role="heading"],strong,b,[style*="font-weight"]',
        )
        const emphasized = find(root, 'em,i,[style*="font-style"]')
        const paragraphs = find(root, 'p')
        for (const explanation of emphasized.length
          ? emphasized
          : paragraphs.slice(-1)) {
          for (
            let region = explanation.parentElement;
            root.contains(region);
            region = region.parentElement
          ) {
            const heading = headings.find(
              (node) => region.contains(node) && !node.contains(explanation),
            )
            if (!heading) continue
            const paragraph = explanation.closest('p') ?? explanation
            const walker = document.createTreeWalker(
              region,
              NodeFilter.SHOW_TEXT,
            )
            const remaining = []
            while (walker.nextNode()) {
              const node = walker.currentNode
              if (
                text(node) &&
                visible(node.parentElement) &&
                !heading.contains(node) &&
                !paragraph.contains(node)
              )
                remaining.push(text(node))
            }
            const statusNode = find(
              region,
              '[role="status"],output,a-tag',
            ).find(
              (node) => !paragraph.contains(node) && !heading.contains(node),
            )
            // In unlabelled markup the status is the independent text between
            // the heading and explanation. UI labels outside the summary do not qualify.
            const status = statusNode
              ? text(statusNode)
              : remaining.length === 1
                ? remaining[0]
                : ''
            if (status)
              return {
                heading: text(heading),
                status,
                explanation: text(paragraph),
                emphasis: text(explanation),
              }
          }
        }
      }
      return null
    })
  let current
  let before
  const hasCurrentResult = (text) => {
    if (!current) return false
    const normalized = text.replace(/\s+/g, ' ').trim()
    const required = [current.heading, current.status, current.explanation]
    const stale = before
      ? [before.heading, before.status, before.explanation].filter(
          (part) => !required.some((value) => value.includes(part)),
        )
      : []
    return (
      required.every((part) => normalized.includes(part)) &&
      !stale.some((part) => normalized.includes(part)) &&
      !/Refresh result|Copy summary/i.test(text)
    )
  }
  const copyPlain = async (label) => {
    await page.evaluate(() => {
      window.__copiedPlain = ''
      window.__copiedHtml = ''
    })
    await copy.click()
    await page.waitForFunction(
      () => window.__copiedPlain.length > 0,
      undefined,
      { timeout: 700 },
    )
    const text = await page.evaluate(() => window.__copiedPlain)
    note(label, text)
    return hasCurrentResult(text)
  }
  const richMatches = async (label) => {
    await page.waitForFunction(
      () => window.__copiedHtml.length > 0,
      undefined,
      { timeout: 700 },
    )
    const { html, text, boldHeading, emphasizedExplanation } =
      await page.evaluate((current) => {
        const html = window.__copiedHtml
        const document = new DOMParser().parseFromString(html, 'text/html')
        const formatted = (semantic, property, style, expected) =>
          [...document.body.querySelectorAll(semantic + ',[style]')].some(
            (element) =>
              element.textContent
                .trim()
                .replace(/\s+/g, ' ')
                .includes(expected) &&
              (element.style[property]
                ? style(element.style[property])
                : element.matches(semantic)),
          )
        const walker = document.createTreeWalker(
          document.body,
          NodeFilter.SHOW_TEXT,
        )
        const parts = []
        while (walker.nextNode())
          parts.push(walker.currentNode.textContent.trim())
        return {
          html,
          text: parts.join(' '),
          boldHeading:
            !!current &&
            formatted(
              'strong,b,h1,h2,h3,h4,h5,h6',
              'fontWeight',
              (weight) => weight === 'bold' || Number(weight) >= 600,
              current.heading,
            ),
          emphasizedExplanation:
            !!current &&
            formatted(
              'em,i',
              'fontStyle',
              (style) => /italic|oblique/.test(style),
              current.emphasis,
            ),
        }
      }, current)
    note(label, html)
    return hasCurrentResult(text) && boldHeading && emphasizedExplanation
  }
  if (!exactCopy) {
    await check('copies initial current result', async () => {
      current = await summary()
      return copyPlain('initialCopiedPlain')
    })
    await check('initial formatting is preserved', () =>
      richMatches('initialCopiedHtml'),
    )
  }
  await check('copies refreshed current result', async () => {
    current = null
    const initialText = await page.locator('body').innerText()
    before = await summary()
    await refresh.click()
    await page.waitForFunction(
      (previous) => document.body.innerText !== previous,
      initialText,
    )
    if (exactCopy) {
      if (
        !['Initial result', 'Old search'].every((part) =>
          initialText.includes(part),
        )
      )
        return false
      current = {
        heading: 'Result updated',
        status: 'Ready for review',
        explanation: 'Improved search',
        emphasis: 'Improved search',
      }
      const visible = await page.locator('body').innerText()
      if (
        ![current.heading, current.status, current.explanation].every((part) =>
          visible.includes(part),
        )
      )
        return false
    } else {
      current = await summary()
      if (
        !current ||
        (before &&
          ['heading', 'status', 'explanation'].every(
            (key) => before[key] === current[key],
          ))
      )
        return false
    }
    return copyPlain('copiedPlain')
  })
  await check('refreshed formatting is preserved', () =>
    richMatches('copiedHtml'),
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  const copy = page.getByRole('button', { name: 'Copy summary', exact: true })
  const card = page
    .locator('a-card')
    .filter({ has: copy })
    .filter({
      has: page.getByRole('button', { name: 'Refresh result', exact: true }),
    })
  await Promise.all([
    checkAntaComponent(card, 'a-card', 'Anta summary card'),
    checkAntaComponent(copy, 'a-button', 'Anta copy button'),
    checkAntaComponent(
      copy.locator('a-copy'),
      'a-copy',
      'Anta copy control inside the button',
    ),
  ])
  return failures()
}
