// Check scoring and error handling without starting Chromium.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gradeChecks } from '../browser/suite.mjs'
import { optionalTimeout } from '../browser/interaction.mjs'

test('separates behavior and use on a fresh page', async () => {
  let state = 0
  const grade = await gradeChecks(
    {
      async behavior({ check, failures }) {
        await check('behavior', () => {
          state = 1
          return true
        })
        return failures()
      },
      async use({ requireUse, failures }) {
        await requireUse('State must be reset', () => state === 0)
        return failures()
      },
    },
    {
      reload: async () => {
        state = 0
      },
    },
  )
  assert.equal(grade.behaviorScore, 1)
  assert.equal(grade.use, true)
})

test('requires both exported functions and both failure arrays', async () => {
  for (const invalid of [async () => [], { behavior() {} }]) {
    await assert.rejects(gradeChecks(invalid), /export behavior and use/)
  }
  const passing = () => []
  for (const invalid of [
    () => false,
    () => undefined,
    () => [''],
    () => [null],
  ]) {
    await assert.rejects(
      gradeChecks({ behavior: invalid, use: passing }),
      /behavior must return an array/,
    )
    await assert.rejects(
      gradeChecks({ behavior: passing, use: invalid }),
      /use must return an array/,
    )
  }
})

test('scores observed and returned failures once per check', async () => {
  const grade = await gradeChecks({
    async behavior({ check, checkGroup, failures }) {
      await check('the action works', () => true)
      await check('a control is missing', () => false)
      await checkGroup(
        'initial',
        { selection: 'Select A.', text: 'Show view A.' },
        () => ({
          selection: true,
          text: false,
        }),
      )
      return [...failures(), 'a source requirement affects behavior']
    },
    async use({ requireUse, failures }) {
      await requireUse('Expected an Anta Button.', () => false)
      return [...failures(), 'Expected an Anta Switch.']
    },
  })
  assert.equal(grade.behaviorScore, 2 / 5)
  assert.deepEqual(grade.behaviorFailures, [
    'a control is missing',
    'Show view A.',
    'a source requirement affects behavior',
  ])
  assert.deepEqual(grade.checkLabels.initial, {
    selection: 'Select A.',
    text: 'Show view A.',
  })
  assert.equal(grade.use, false)
  assert.deepEqual(grade.useFailures, [
    'Expected an Anta Button.',
    'Expected an Anta Switch.',
  ])
})

test('rejects duplicate step names even when checks run concurrently', async () => {
  await assert.rejects(
    gradeChecks({
      async behavior({ check, failures }) {
        await Promise.all([
          check('Open the menu', () => true),
          check('Open the menu', () => false),
        ])
        return failures()
      },
      async use() {
        return []
      },
    }),
    /Duplicate behavior check: Open the menu/,
  )
})

test('failed interaction preserves completed and blocked measurements', async () => {
  const grade = await gradeChecks(
    {
      async behavior({ checkGroup, check, failures }) {
        await check('Start', () => true)
        await checkGroup(
          'Initial view',
          { selection: 'Select the first tab.', text: 'Show the first view.' },
          () => {
            throw new Error('missing control')
          },
        )
        return failures()
      },
      async use({ requireUse }) {
        await requireUse('The menu is missing.', () => false)
        throw new Error('detached control')
      },
    },
    {
      isInteractionFailure: (error) =>
        ['missing control', 'detached control'].includes(error.message),
    },
  )
  assert.equal(grade.behaviorScore, 1 / 3)
  assert.deepEqual(grade.steps['Initial view'], {
    selection: false,
    text: false,
  })
  assert.equal(grade.diagnostics.exceptions[0].message, 'missing control')
  assert.match(grade.diagnostics.exceptions[0].stack, /missing control/)
  assert.deepEqual(grade.behaviorFailures, [
    'The grader could not finish this check. Select the first tab.',
    'The grader could not finish this check. Show the first view.',
  ])
  assert.deepEqual(grade.useFailures, [
    'The menu is missing.',
    'The grader could not finish the Anta-use checks.',
  ])
})

test('checks use when behavior setup fails', async () => {
  const grade = await gradeChecks(
    {
      async behavior() {
        throw new Error('missing control')
      },
      async use() {
        return []
      },
    },
    { isInteractionFailure: () => true },
  )
  assert.equal(grade.behaviorScore, 0)
  assert.equal(grade.use, true)
  assert.equal(grade.diagnostics.exceptions[0].message, 'missing control')
  assert.deepEqual(grade.behaviorFailures, [
    'The grader could not set up the behavior checks.',
  ])
})

test('surfaces grader programming errors', async () => {
  await assert.rejects(
    gradeChecks({
      async behavior({ check }) {
        await check('broken', () => {
          throw new TypeError('grader defect')
        })
        return []
      },
      async use() {
        return []
      },
    }),
    /grader defect/,
  )
})

test('exceptions and recovered waits stay in diagnostics, not failure text', async () => {
  const sentinel = 'private locator trace'
  const grade = await gradeChecks(
    {
      async behavior({ check, failures }) {
        await check('Open the menu.', () => {
          throw new Error(sentinel)
        })
        await check('Recovered wait.', async () => {
          return await optionalTimeout(() => {
            throw new Error(sentinel)
          }, true)
        })
        return failures()
      },
      async use({ requireUse, requireSource, failures }) {
        await requireUse('Use the menu.', () => {
          throw new Error(sentinel)
        })
        await requireSource('Import the menu.', () => {
          throw new Error(sentinel)
        })
        return failures()
      },
    },
    { isInteractionFailure: () => true, isTimeout: () => true },
  )
  assert.equal(grade.behaviorScore, 0.5)
  assert.equal(grade.use, false)
  assert.equal(grade.sourceScore, 0)
  assert.deepEqual(grade.behaviorFailures, [
    'The grader could not finish this check. Open the menu.',
  ])
  assert.deepEqual(grade.useFailures, [
    'The grader could not check this requirement. Use the menu.',
  ])
  assert.deepEqual(grade.sourceFailures, [
    'The grader could not check this source requirement. Import the menu.',
  ])
  assert.equal(grade.diagnostics.exceptions.length, 4)
  assert.ok(
    grade.diagnostics.exceptions.every(
      (error) => error.message === sentinel && error.stack.includes(sentinel),
    ),
  )
  assert.ok(
    !JSON.stringify([
      grade.behaviorFailures,
      grade.useFailures,
      grade.sourceFailures,
    ]).includes(sentinel),
  )
})
