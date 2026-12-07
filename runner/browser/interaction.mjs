// Keep exceptions from browser checks and optional waits in grader diagnostics.

import { AsyncLocalStorage } from 'node:async_hooks'

const context = new AsyncLocalStorage()

export function isAmbiguousControl(error) {
  return (
    error instanceof Error &&
    /^locator\.\w+: Error: strict mode violation:/.test(error.message)
  )
}

export function withDiagnostics(
  diagnostics,
  { isTimeout, isInteractionFailure },
  run,
) {
  return context.run({ diagnostics, isTimeout, isInteractionFailure }, run)
}

export function withDiagnosticLabel(check, run) {
  return context.run({ ...context.getStore(), check }, run)
}

export function describeError(error, seen = new Set()) {
  if (!(error instanceof Error)) return { message: String(error) }
  if (seen.has(error)) return { message: 'Repeated exception cause' }
  seen.add(error)
  return {
    name: error.name,
    message: error.message,
    stack: error.stack,
    ...(error.cause !== undefined && {
      cause: describeError(error.cause, seen),
    }),
  }
}

export function recordDiagnostic(error, check) {
  const active = context.getStore()
  if (!active?.diagnostics) return
  const label = check ?? active.check
  ;(active.diagnostics.exceptions ??= []).push({
    ...(label && { check: label }),
    ...describeError(error),
  })
}

async function recover(operation, fallback, classify) {
  try {
    return await operation()
  } catch (error) {
    if (!context.getStore()?.[classify]?.(error)) throw error
    recordDiagnostic(error)
    return fallback
  }
}

export function optionalTimeout(operation, fallback) {
  return recover(operation, fallback, 'isTimeout')
}

export function recoverInteraction(operation, fallback) {
  return recover(operation, fallback, 'isInteractionFailure')
}
