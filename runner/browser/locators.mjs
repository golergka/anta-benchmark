// Find visible content and form controls consistently across sample graders.

import { TimeoutError } from './browser.mjs'
export const visibleText = (page, text) =>
  page.getByText(text, { exact: true }).filter({ visible: true })

export async function waitForContent(locator) {
  await locator
    .first()
    .waitFor({ timeout: 1500 })
    .catch((error) => {
      if (!(error instanceof TimeoutError)) throw error
    })
}

export async function attachedAndPainted(locator) {
  return locator.evaluateAll(
    (elements) =>
      elements.filter((element) => {
        const { width, height } = element.getBoundingClientRect()
        if (!width || !height) return false
        for (
          let node = element;
          node;
          node = node.parentElement ?? node.getRootNode().host
        ) {
          const style = getComputedStyle(node)
          if (style.visibility !== 'visible' || Number(style.opacity) === 0)
            return false
        }
        return true
      }).length > 0,
  )
}

export async function hasOne(locator) {
  return (await locator.count()) === 1
}

export async function menuAnchoredTo(menus, control) {
  if (!(await hasOne(control))) return null
  const handle = await control.elementHandle()
  try {
    for (const menu of await menus.all()) {
      const ownsTrigger = await menu.evaluate((element, trigger) => {
        for (
          let node = trigger;
          node;
          node = node.parentElement ?? node.getRootNode().host
        ) {
          if (element.triggerAnchor === node) return true
        }
        return false
      }, handle)
      if (ownsTrigger) return menu
    }
    return null
  } finally {
    await handle.dispose()
  }
}

export async function waitForVisible(locator) {
  await locator.first().waitFor({ timeout: 1200 })
}

export function sameRow(first, second) {
  return (
    Math.min(first.y + first.height, second.y + second.height) -
      Math.max(first.y, second.y) >=
    Math.min(first.height, second.height) / 2
  )
}
