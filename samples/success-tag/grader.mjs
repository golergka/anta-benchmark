// Grade whether submitted code meets the `Show a success tag` task.

import { successTagChecks } from '../../runner/browser/tag-tone.mjs'

import {
  variantLevel,
  chooseNamedOption,
} from '../../runner/browser/prompt-variants.mjs'

const { behavior: badgeBehavior, use } = successTagChecks('Passed')

export { use }

export async function behavior(context) {
  const { page, check, failures } = context
  await badgeBehavior(context)
  const level = variantLevel()
  const shown = (name) =>
    page
      .getByText(name, { exact: typeof name === 'string' })
      .filter({ visible: true })
      .first()
      .isVisible()
  if (level >= 1 && level <= 3) {
    await check('Initial query summary reports five rows', () =>
      shown(
        level === 1 ? /5 rows returned\s*·\s*Just now/i : /5 rows returned/i,
      ),
    )
  }
  if (level === 3) {
    await check('Query table shows all requested columns', async () =>
      (
        await Promise.all(
          ['Month', 'Segment', 'Customers', 'Revenue'].map(shown),
        )
      ).every(Boolean),
    )
  }
  if (level === 2 || level === 3) {
    await check(
      'Problems shows three issues and Query results restores the summary',
      async () => {
        await chooseNamedOption(page, 'Problems')
        if (!(await shown(/3 issues/i)) || (await shown(/5 rows returned/i)))
          return false
        await chooseNamedOption(page, 'Query results')
        return shown(/5 rows returned/i)
      },
    )
  }
  if (level === 4) {
    for (const [run, status] of [
      ['Previous unit tests', 'Failed'],
      ['Integration tests', 'Running'],
      ['Unit tests', 'Passed'],
    ]) {
      await check(run + ' displays ' + status, async () => {
        await chooseNamedOption(page, run, /run|test/i)
        return shown(status)
      })
    }
  }
  if (level === 10 || level === 11) {
    const rows = [
      ['Integration tests', 'Timed out'],
      ['Build', 'Passed'],
      ['Type check', 'Queued'],
    ]
    async function matchingRow(name, status) {
      const title = page
        .getByText(name, { exact: true })
        .filter({ visible: true })
      if (!(await title.count())) return false
      return title.first().evaluate(
        (node, { status, names }) => {
          for (let el = node.parentElement; el; el = el.parentElement) {
            const text = el.innerText
            if (names.some((other) => text.includes(other))) return false
            if (text.includes(status)) return true
          }
          return false
        },
        {
          status,
          names: rows.map((row) => row[0]).filter((other) => other !== name),
        },
      )
    }
    await check(
      'Initial history pairs all three runs with their statuses',
      async () =>
        (
          await Promise.all(
            rows.map(([run, status]) => matchingRow(run, status)),
          )
        ).every(Boolean),
    )
    await check('The three outcomes use distinct badge colors', async () => {
      const colors = []
      for (const [, status] of rows) {
        const badge = page
          .getByText(status, { exact: true })
          .filter({ visible: true })
          .first()
        if (!(await badge.count())) return false
        const paint = await badge.evaluate((label, text) => {
          let root = label
          while (root.parentElement?.textContent.trim() === text)
            root = root.parentElement
          const paints = new Set()
          for (const el of [root, ...root.querySelectorAll('*')]) {
            const style = getComputedStyle(el)
            if (
              !el.checkVisibility({
                visibilityProperty: true,
                opacityProperty: true,
              })
            )
              continue
            paints.add(style.color)
            paints.add(style.backgroundColor)
            if (el instanceof SVGElement) paints.add(style.fill)
            if (style.borderTopStyle !== 'none')
              paints.add(style.borderTopColor)
          }
          return [...paints].sort().join('|')
        }, status)
        colors.push(paint)
      }
      return new Set(colors).size === rows.length
    })
    await check(
      'Completed runs filters the in-progress row and All runs restores it',
      async () => {
        await chooseNamedOption(page, 'Completed runs', /filter|runs/i)
        if (
          (await shown('Type check')) ||
          !(await matchingRow(...rows[0])) ||
          !(await matchingRow(...rows[1]))
        )
          return false
        await chooseNamedOption(page, 'All runs', /filter|runs/i)
        return matchingRow(...rows[2])
      },
    )
  }
  return failures()
}
