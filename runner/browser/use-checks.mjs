// Collect specific Anta-use and source-constraint failures from sample checks.

import { recordDiagnostic, withDiagnosticLabel } from './interaction.mjs'

export const styleOnlyAnta = {
  'a-breadcrumbs': ['components/Breadcrumbs.css', 'bundle.css'],
  'a-card': ['elements/a-card.css', 'bundle.css'],
  'a-loader': ['elements/a-loader.css', 'bundle.css'],
  'a-progress': ['elements/a-progress.css', 'bundle.css'],
  'a-tag': ['elements/a-tag.css', 'bundle.css'],
  'a-title': ['elements/a-title.css', 'bundle.css'],
}

export function createUseChecks(isAnta, isInteractionFailure = () => false) {
  const useFailures = []
  const requireUse = async (message, test) => {
    if (
      typeof message !== 'string' ||
      !message.trim() ||
      typeof test !== 'function'
    ) {
      throw new TypeError(
        'requireUse needs a failure message and a test function',
      )
    }
    try {
      if ((await withDiagnosticLabel(message, test)) === true) return true
      useFailures.push(message)
    } catch (error) {
      if (!isInteractionFailure(error)) throw error
      recordDiagnostic(error, message)
      useFailures.push(
        `The grader could not check this requirement. ${message}`,
      )
    }
    return false
  }
  const checkAntaComponent = async (locator, tag, description) => {
    if (typeof description !== 'string' || !description.trim()) {
      throw new TypeError(
        'checkAntaComponent needs a description of the required element',
      )
    }
    let count
    try {
      count = await locator.count()
    } catch (error) {
      if (!isInteractionFailure(error)) throw error
      return requireUse(`Could not locate the ${description} (${tag}).`, () => {
        throw error
      })
    }
    if (count !== 1) {
      return requireUse(
        `Expected one ${description} (${tag}); found ${count}.`,
        () => false,
      )
    }
    let actualTag
    try {
      actualTag = await locator.evaluate((element) => element.localName)
    } catch (error) {
      if (!isInteractionFailure(error)) throw error
      return requireUse(
        `Could not inspect the ${description} (${tag}).`,
        () => {
          throw error
        },
      )
    }
    if (actualTag !== tag) {
      return requireUse(
        `Expected the ${description} to be ${tag}; found ${actualTag}.`,
        () => false,
      )
    }
    if (!Object.hasOwn(styleOnlyAnta, tag)) {
      let registered
      try {
        registered = await locator.evaluate(
          (element, name) =>
            !!customElements.get(name) &&
            Object.getPrototypeOf(element) ===
              customElements.get(name).prototype,
          tag,
        )
      } catch (error) {
        if (!isInteractionFailure(error)) throw error
        return requireUse(
          `Could not inspect registration of the ${description} (${tag}).`,
          () => {
            throw error
          },
        )
      }
      if (!registered) {
        return requireUse(
          `The ${description} (${tag}) is not registered as a custom element.`,
          () => false,
        )
      }
    }
    const required = Object.hasOwn(styleOnlyAnta, tag)
      ? 'styles'
      : 'implementation'
    return requireUse(
      `The ${description} (${tag}) does not use the installed Anta ${required}.`,
      () => isAnta(locator, tag),
    )
  }
  return { useFailures, requireUse, checkAntaComponent }
}

export function createSourceChecks(isInteractionFailure = () => false) {
  const sourceFailures = []
  const sourceResults = []
  const requireSource = async (message, test) => {
    if (
      typeof message !== 'string' ||
      !message.trim() ||
      typeof test !== 'function'
    ) {
      throw new TypeError(
        'requireSource needs a failure message and a test function',
      )
    }
    try {
      const passed = (await withDiagnosticLabel(message, test)) === true
      sourceResults.push(passed)
      if (!passed) sourceFailures.push(message)
      return passed
    } catch (error) {
      if (!isInteractionFailure(error)) throw error
      sourceResults.push(false)
      recordDiagnostic(error, message)
      sourceFailures.push(
        `The grader could not check this source requirement. ${message}`,
      )
      return false
    }
  }
  return { sourceFailures, sourceResults, requireSource }
}
