// Run a sample grader and return its behavior, Anta-use, and source results.

import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  addRendererChecks,
  addSharedChecks,
  isInteractionFailure,
  navigate,
  TimeoutError,
  withBrowser,
} from './browser.mjs'
import { describeError } from './interaction.mjs'
import {
  onboardingUseCheck,
  productionApp,
  SubmissionBuildError,
} from './onboarding.mjs'
import { gradeChecks, validateGrader } from './suite.mjs'

function appLoadFailure(message, diagnostics = {}) {
  return {
    behavior: false,
    behaviorScore: 0,
    behaviorFailures: [message],
    steps: { 'The submitted app loads': false },
    use: false,
    useFailures: [
      'The grader could not check Anta use because the app did not load.',
    ],
    sourceFailures: [],
    diagnostics,
    browserErrors: [],
  }
}

function transferMeter(page) {
  const transfers = []
  const resources = new Set([
    'document',
    'script',
    'stylesheet',
    'image',
    'font',
    'fetch',
    'xhr',
  ])
  page.on('requestfinished', (request) => {
    if (resources.has(request.resourceType())) {
      transfers.push(request.sizes().then((sizes) => sizes.responseBodySize))
    }
  })
  return async () => {
    await page.waitForLoadState('networkidle')
    return (await Promise.all(transfers)).reduce((sum, size) => sum + size, 0)
  }
}

async function runSample(grader) {
  validateGrader(grader)
  const { environment = 'browser' } = grader
  if (
    !['browser', 'onboarding', 'vite', 'next', 'host'].includes(environment)
  ) {
    throw new Error(`Unknown sample grader environment: ${environment}`)
  }
  const isTimeout = (error) => error instanceof TimeoutError
  if (environment === 'host')
    return gradeChecks(grader, { isInteractionFailure, isTimeout })

  const onboarding = environment !== 'browser'
  const run = (appOrigin, { readServerRenderer, prerender } = {}) =>
    withBrowser(
      async ({
        page,
        session,
        origin,
        errors,
        isAnta,
        isAntaStyle,
        inspectShared,
        shared,
      }) => {
        const transferredBytes = onboarding ? transferMeter(page) : undefined
        const load = () =>
          navigate(() =>
            page.goto(origin, {
              waitUntil: onboarding ? 'networkidle' : 'domcontentloaded',
            }),
          )
        const reload = async () => {
          await load()
          await page.evaluate(
            () =>
              new Promise((resolve) =>
                requestAnimationFrame(() => requestAnimationFrame(resolve)),
              ),
          )
        }
        let grade
        if (onboarding) {
          const response = await load()
          if (response && response.status() >= 400) {
            grade = appLoadFailure(
              `The submitted page returned HTTP ${response.status()}.`,
            )
          }
        }
        if (!grade) {
          // The production app has already loaded for its behavior phase.
          let firstPhase = onboarding
          grade = await gradeChecks(grader, {
            page,
            session,
            origin,
            browserErrors: errors,
            isAnta,
            isAntaStyle,
            isInteractionFailure,
            isTimeout,
            inspectShared,
            transferredBytes,
            createOnboardingChecks: onboarding
              ? (requireUse) => ({ uses: onboardingUseCheck(page, requireUse) })
              : undefined,
            reload: async () => {
              if (firstPhase) firstPhase = false
              else await reload()
            },
          })
        }
        if (readServerRenderer)
          shared.serverRenderer = await readServerRenderer()
        shared.prerenderRenderer = prerender
        return addSharedChecks(grade, shared, errors)
      },
      { appOrigin },
    )
  try {
    return environment === 'vite' || environment === 'next'
      ? await productionApp(environment, run)
      : await run()
  } catch (error) {
    if (!(error instanceof SubmissionBuildError)) throw error
    return addRendererChecks(
      appLoadFailure('The submitted app did not build.', {
        exceptions: [{ check: 'Production build', ...describeError(error) }],
      }),
      { prerender: error.prerender },
    )
  }
}

const modulePath = process.argv[2]
if (!modulePath) throw new Error('Specify the path to a sample grader module')
const grader = await import(pathToFileURL(resolve(modulePath)).href)
console.log(JSON.stringify(await runSample(grader)))
