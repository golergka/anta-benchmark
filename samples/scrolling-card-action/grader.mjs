// Grade independent incident scrolling and the Refresh action on the service Card.

const refreshAction = (page) =>
  page.getByRole('button', { name: /^Refresh\b/i })
async function refreshTimestamp(page, refresh) {
  const timestamps = page
    .getByText(/^Last refreshed\b/i)
    .filter({ visible: true })
  if ((await timestamps.count()) <= 1 || (await refresh.count()) !== 1)
    return timestamps.first()
  const action = await refresh.elementHandle()
  try {
    const index = await timestamps.evaluateAll((elements, button) => {
      function ancestors(element) {
        const chain = []
        for (
          let node = element;
          node;
          node =
            node.assignedSlot ?? node.parentElement ?? node.getRootNode().host
        )
          chain.push(node)
        return chain
      }
      const actionAncestors = ancestors(button)
      const distances = elements.map((element) => {
        const chain = ancestors(element)
        return actionAncestors.findIndex((parent) => chain.includes(parent))
      })
      return distances.indexOf(Math.min(...distances))
    }, action)
    return timestamps.nth(index)
  } finally {
    await action.dispose()
  }
}

async function incidentHistory(page, refresh) {
  const elements = page.locator('body *')
  if ((await refresh.count()) !== 1) return null
  const action = await refresh.elementHandle()
  const timestamp = await refreshTimestamp(page, refresh)
  const timestampNode = (await timestamp.count())
    ? await timestamp.elementHandle()
    : null
  try {
    const index = await elements.evaluateAll(
      (nodes, { button, timestamp }) => {
        function ancestors(element) {
          const chain = []
          for (
            let node = element;
            node;
            node =
              node.assignedSlot ?? node.parentElement ?? node.getRootNode().host
          )
            chain.push(node)
          return chain
        }
        const actionAncestors = ancestors(button)
        const timestampAncestors = ancestors(timestamp)
        const surface = actionAncestors.find(
          (node) =>
            node.matches('a-card') ||
            (node.matches('article, main, section, [role="region"]') &&
              timestampAncestors.includes(node)),
        )
        const incidentLists = nodes.filter(
          (node) =>
            node.matches(
              'div, section, ul, ol, [role="list"], [role="region"]',
            ) &&
            /incident/i.test(node.getAttribute('aria-label') ?? '') &&
            surface &&
            ancestors(node).includes(surface),
        )

        const scrollable = []
        for (const [index, node] of nodes.entries()) {
          const style = getComputedStyle(node)
          if (
            !/^(auto|scroll)$/.test(style.overflowY) ||
            style.visibility !== 'visible' ||
            !node.clientWidth ||
            !node.clientHeight ||
            node.scrollHeight <= node.clientHeight + 1
          )
            continue

          const chain = ancestors(node)
          if (surface && !chain.includes(surface)) continue
          if (
            incidentLists.length &&
            !incidentLists.some(
              (list) => chain.includes(list) || ancestors(list).includes(node),
            )
          )
            continue
          const distance = actionAncestors.findIndex((parent) =>
            chain.includes(parent),
          )
          // Prefer explicit incident histories or lists when several areas share the same surface.
          const named = /incident/i.test(node.getAttribute('aria-label') ?? '')
          const list =
            node.matches('ul, ol, [role="list"], table') ||
            Boolean(node.querySelector('ul, ol, [role="list"], table'))
          scrollable.push({
            index,
            distance,
            specificity: named ? 2 : Number(list),
          })
        }
        scrollable.sort(
          (a, b) => b.specificity - a.specificity || a.distance - b.distance,
        )
        return scrollable[0]?.index ?? -1
      },
      { button: action, timestamp: timestampNode },
    )
    return index < 0 ? null : elements.nth(index)
  } finally {
    await action.dispose()
    await timestampNode?.dispose()
  }
}

export async function behavior({ page, check, failures }) {
  const refresh = refreshAction(page)
  const readTimestamp = (element) => {
    const label = /^\s*Last refreshed\s*[:—-]?\s*/i
    const value = element.innerText.replace(label, '').trim()
    return value || element.parentElement.innerText.replace(label, '').trim()
  }
  await check('The history scrolls independently of Refresh', async () => {
    const history = await incidentHistory(page, refresh)
    if (!history) return false
    const end = await history.evaluate((node) => {
      node.scrollTop = node.scrollHeight
      return node.scrollTop
    })
    if (end <= 0) return false
    await refresh.click({ trial: true })
    return (await history.evaluate((node) => node.scrollTop)) >= end - 1
  })
  await check('Refresh changes the visible timestamp', async () => {
    const timestamp = await refreshTimestamp(page, refresh)
    const before = await timestamp.evaluate(readTimestamp)
    await refresh.click()
    const deadline = Date.now() + 1800
    do {
      const value = await timestamp.evaluate(readTimestamp)
      if (value && value !== before) return true
      await page.waitForTimeout(50)
    } while (Date.now() < deadline)
    return false
  })
  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const refresh = refreshAction(page)
  const history = await incidentHistory(page, refresh)
  if (!history) {
    await requireUse(
      'Could not locate an incident history associated with Refresh.',
      () => false,
    )
    return failures()
  }
  const cards = page.locator('a-card')
  const action = await refresh.elementHandle()
  const list = await history.elementHandle()
  try {
    const index = await cards.evaluateAll(
      (elements, { action, list }) => {
        function owner(element) {
          for (
            let node = element;
            node;
            node =
              node.assignedSlot ?? node.parentElement ?? node.getRootNode().host
          )
            if (node.localName === 'a-card') return node
          return null
        }
        const card = owner(list)
        return card === owner(action) ? elements.indexOf(card) : -1
      },
      { action, list },
    )
    await checkAntaComponent(
      cards.nth(index < 0 ? await cards.count() : index),
      'a-card',
      'Anta card with the Refresh action and incident history',
    )
  } finally {
    await action.dispose()
    await list.dispose()
  }
  return failures()
}
