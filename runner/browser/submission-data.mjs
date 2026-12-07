// Parse JSON from the submitted app with a caller-supplied fallback.

import { recordDiagnostic } from './interaction.mjs'

export function parseSubmittedJson(text, fallback) {
  try {
    return JSON.parse(text)
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    recordDiagnostic(error, 'Submitted JSON')
    return fallback
  }
}
