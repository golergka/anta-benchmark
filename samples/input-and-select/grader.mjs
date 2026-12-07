// Grade whether submitted code meets the `Search a feed` task.

import {
  variantLevel,
  chooseNamedOption,
} from '../../runner/browser/prompt-variants.mjs'

import {
  labeledInput,
  checkAntaInput,
} from '../../runner/browser/input-field.mjs'

export async function behavior({ page, check, note, failures }) {
  const field = labeledInput(page, /^search$/i)
  const values = {}
  async function matches(step, expected) {
    // Allow the controlled value to settle after React handles the input event.
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    )
    values[step] = await field.inputValue()
    return values[step] === expected
  }
  await check('empty search field', async () => matches('initial', ''))
  await check('typing keeps the query', async () => {
    await field.pressSequentially('hello')
    return matches('typed', 'hello')
  })
  await check('replacing the query keeps the replacement', async () => {
    await field.fill('design')
    return matches('replaced', 'design')
  })
  await check('clearing empties the field', async () => {
    await field.fill('')
    return matches('cleared', '')
  })
  note('fieldValues', values)
  note(
    'eventInField',
    Object.values(values).some((value) =>
      /\[object (?:InputEvent|Event)\]/.test(value),
    ),
  )

  const level = variantLevel()
  const visible = (name) =>
    page
      .getByText(name, { exact: true })
      .filter({ visible: true })
      .first()
      .isVisible()
  if (level === 2) {
    for (const name of [
      'Trending topics',
      'The creative process',
      'Open source',
      'Architecture',
    ])
      await check(name + ' is visible', () => visible(name))
  }
  if (level === 3) {
    await check(
      'Search has its requested placeholder',
      async () => (await field.getAttribute('placeholder')) === 'Search',
    )
    await check(
      'Subscribe opens Premium and Back returns to the feed',
      async () => {
        if (!(await visible('Subscribe to Premium'))) return false
        await chooseNamedOption(page, 'Subscribe')
        await chooseNamedOption(page, 'Back to feed')
        return (
          (await field.isVisible()) && (await visible('Subscribe to Premium'))
        )
      },
    )
  }
  if ([4, 10, 11, 13].includes(level)) {
    const books = ['Design notes', 'Meeting notes', 'Hello world']
    async function results(query) {
      const states = await Promise.all(books.map(visible))
      return states.every(
        (shown, index) => shown === books[index].toLowerCase().includes(query),
      )
    }
    async function aboveResults(pattern, firstBook) {
      const first = await page
        .getByText(firstBook, { exact: true })
        .filter({ visible: true })
        .first()
        .boundingBox()
      if (!first) return false
      const matches = page.getByText(pattern).filter({ visible: true })
      return matches.evaluateAll(
        (elements, top) =>
          elements.some((el) => el.getBoundingClientRect().bottom <= top + 2),
        first.y,
      )
    }
    await check('Empty query shows all three notebooks', () => results(''))
    await check('Typing filters the list and displays the query', async () => {
      await field.fill('desi')
      return (
        (await results('desi')) &&
        (await aboveResults(/\bdesi\b/i, 'Design notes'))
      )
    })
    if (level === 13) {
      for (const [choice, query] of [
        ['Meetings', 'meeting'],
        ['Design', 'design'],
        ['All notebooks', ''],
      ]) {
        await check(
          choice + ' restores its query, results and count',
          async () => {
            await chooseNamedOption(page, choice, /Saved search/i)
            const count = query ? 1 : 3
            return (
              (await field.inputValue()) === query &&
              (await results(query)) &&
              (await aboveResults(
                new RegExp('\\b' + count + '\\b'),
                query === 'meeting' ? 'Meeting notes' : 'Design notes',
              ))
            )
          },
        )
      }
    } else if (level === 10 || level === 11) {
      for (const query of ['meeting', 'design']) {
        await check(
          'Recent search ' + query + ' updates the query and list',
          async () => {
            await chooseNamedOption(page, query, /recent/i)
            return (
              (await field.inputValue()) === query && (await results(query))
            )
          },
        )
      }
      await check('Clear restores the full notebook list', async () => {
        await chooseNamedOption(page, 'Clear')
        return (await field.inputValue()) === '' && (await results(''))
      })
    } else {
      await check(
        'Clearing the query restores the full notebook list',
        async () => {
          await field.fill('')
          return await results('')
        },
      )
    }
  }

  return failures()
}

export async function use({ page, requireUse, checkAntaComponent, failures }) {
  const field = labeledInput(page, /^search$/i)
  await checkAntaInput(
    page,
    field,
    requireUse,
    checkAntaComponent,
    'Search field',
  )
  return failures()
}
