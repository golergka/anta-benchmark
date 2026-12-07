// Run both sample checks and preserve their scores and failure messages.

import { createUseChecks, createSourceChecks } from './use-checks.mjs'
import {
  isAmbiguousControl,
  recordDiagnostic,
  withDiagnosticLabel,
  withDiagnostics,
} from './interaction.mjs'

export function validateGrader(grader) {
  if (
    typeof grader !== 'object' ||
    typeof grader?.behavior !== 'function' ||
    typeof grader?.use !== 'function'
  ) {
    throw new TypeError('Sample grader must export behavior and use functions')
  }
}

function failureList(value, phase) {
  if (
    !Array.isArray(value) ||
    value.some((message) => typeof message !== 'string' || !message.trim())
  ) {
    throw new TypeError(
      `${phase} must return an array of nonempty failure messages`,
    )
  }
  return [...new Set(value)]
}

function behaviorChecks(steps, isInteractionFailure, inspectShared) {
  const labels = {}
  const names = new Set()
  const incomplete = new Map()
  const explanation = (name, label) => {
    const reason = incomplete.get(name)
    return reason ? `${reason} ${label}` : label
  }
  const failures = () =>
    Object.entries(steps).flatMap(([name, result]) =>
      typeof result === 'boolean'
        ? result
          ? []
          : [explanation(name, labels[name] ?? name)]
        : Object.entries(result)
            .filter(([, passed]) => !passed)
            .map(([key]) => explanation(name, labels[name][key])),
    )

  const observe = async (name, test, messages, fallback, validate) => {
    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof test !== 'function'
    ) {
      throw new TypeError('A behavior check needs a name and a test function')
    }
    if (names.has(name)) {
      throw new Error(`Duplicate behavior check: ${name}`)
    }
    names.add(name)
    await inspectShared()
    let result
    try {
      result = await withDiagnosticLabel(name, test)
    } catch (error) {
      if (!isInteractionFailure(error)) throw error
      recordDiagnostic(error, name)
      incomplete.set(
        name,
        isAmbiguousControl(error)
          ? 'The check found more than one matching control.'
          : 'The grader could not finish this check.',
      )
      result = fallback
    }
    validate(result)
    steps[name] = result
    labels[name] = messages
    await inspectShared()
    return result
  }

  const check = (name, test, message = name) => {
    failureList([message], 'behavior')
    return observe(name, test, message, false, (result) => {
      if (typeof result !== 'boolean') {
        throw new TypeError(
          `Invalid check result for ${name}: expected boolean`,
        )
      }
    })
  }

  const checkGroup = (name, messages, test) => {
    const keys = Object.keys(messages)
    if (!keys.length || keys.some((key) => !key.trim())) {
      throw new TypeError(
        `Invalid check group ${name}: expected named checks with failure messages`,
      )
    }
    failureList(Object.values(messages), 'behavior')
    return observe(
      name,
      test,
      messages,
      Object.fromEntries(keys.map((key) => [key, false])),
      (result) => {
        if (
          !result ||
          Object.keys(result).length !== keys.length ||
          keys.some(
            (key) =>
              !Object.hasOwn(result, key) || typeof result[key] !== 'boolean',
          )
        ) {
          throw new TypeError(
            `Invalid check group result for ${name}: expected one boolean per check`,
          )
        }
      },
    )
  }

  const checkLabels = () =>
    Object.fromEntries(
      Object.entries(labels).filter(
        ([, messages]) => typeof messages === 'object',
      ),
    )

  return { check, checkGroup, checkLabels, failures, labels }
}

export async function gradeChecks(grader, context = {}) {
  validateGrader(grader)
  const diagnostics = {}
  return withDiagnostics(diagnostics, context, () =>
    runChecks(grader, context, diagnostics),
  )
}

async function runChecks(grader, context, diagnostics) {
  const {
    reload = async () => {},
    isInteractionFailure = () => false,
    inspectShared = async () => {},
    createOnboardingChecks,
    browserErrors = [],
  } = context
  const steps = {}
  const { check, checkGroup, checkLabels, failures, labels } = behaviorChecks(
    steps,
    isInteractionFailure,
    inspectShared,
  )
  const note = (key, value) => {
    diagnostics[key] = value
  }
  const { useFailures, requireUse, checkAntaComponent } = createUseChecks(
    context.isAnta,
    isInteractionFailure,
  )
  const onboardingChecks = createOnboardingChecks?.(requireUse) ?? {}
  const { sourceFailures, sourceResults, requireSource } =
    createSourceChecks(isInteractionFailure)
  const args = {
    ...context,
    reload,
    note,
    diagnostics,
    requireSource,
    browserErrors,
  }

  await reload()
  let reportedBehavior = []
  let interrupted = false
  try {
    reportedBehavior = failureList(
      await grader.behavior({
        ...args,
        check,
        checkGroup,
        failures,
      }),
      'behavior',
    )
  } catch (error) {
    if (!isInteractionFailure(error)) throw error
    interrupted = true
    steps['behavior setup'] = false
    labels['behavior setup'] =
      'The grader could not set up the behavior checks.'
    recordDiagnostic(error, 'Behavior setup')
  }
  const measuredFailures = failures()
  for (const failure of reportedBehavior) {
    if (measuredFailures.includes(failure)) continue
    if (Object.hasOwn(steps, failure)) {
      throw new Error(
        `Behavior returned a failure for a passing check: ${failure}`,
      )
    }
    steps[failure] = false
  }
  if (!Object.keys(steps).length) steps['Sample behavior'] = true

  await inspectShared()
  await reload()
  let reportedUse = []
  try {
    reportedUse = failureList(
      await grader.use({
        ...args,
        ...onboardingChecks,
        requireUse,
        checkAntaComponent,
        failures: () => [...useFailures],
      }),
      'use',
    )
  } catch (error) {
    if (!isInteractionFailure(error)) throw error
    recordDiagnostic(error, 'Anta-use setup')
    useFailures.push('The grader could not finish the Anta-use checks.')
  }
  await inspectShared()
  const checks = Object.values(steps).flatMap((value) =>
    typeof value === 'boolean' ? [value] : Object.values(value),
  )
  const behaviorScore = interrupted
    ? 0
    : checks.filter(Boolean).length / checks.length
  const antaFailures = [...new Set([...useFailures, ...reportedUse])]
  const sourceScore = sourceResults.length
    ? Number(sourceResults.every(Boolean))
    : undefined
  return {
    use: !antaFailures.length,
    behavior: behaviorScore === 1,
    behaviorScore,
    sourceScore,
    steps,
    behaviorFailures: failures(),
    checkLabels: checkLabels(),
    useFailures: antaFailures,
    sourceFailures,
    diagnostics,
    browserErrors,
  }
}
