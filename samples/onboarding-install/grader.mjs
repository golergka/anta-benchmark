// Grade whether submitted code meets the `Install Anta in an empty project` task.

import { navigate, withBrowser } from '../../runner/browser/browser.mjs'
import {
  checkProductionBuild,
  declaresRuntimeAnta,
} from '../../runner/browser/onboarding.mjs'

export const environment = 'host'

const buildStep = 'Project builds'
const emptyStep = 'App remains empty'

export async function behavior({
  check,
  diagnostics,
  browserErrors,
  failures,
}) {
  const built = await checkProductionBuild(
    'project-build',
    async (appOrigin) => {
      await check(buildStep, () => true)
      await withBrowser(
        async ({ page, errors }) => {
          await check(emptyStep, async () => {
            const response = await navigate(() =>
              page.goto(appOrigin, { waitUntil: 'networkidle' }),
            )
            browserErrors.push(...errors)
            if (!response?.ok() || errors.length) return false
            return page.evaluate(() => {
              if (document.body.innerText.trim()) return false
              const elements = document.body.querySelectorAll(
                'a[href], audio[controls], button, canvas, embed, iframe, img, input, object, select, svg, textarea, video, [contenteditable], [role="button"]',
              )
              return !Array.from(elements).some(
                (element) =>
                  element.checkVisibility({
                    opacityProperty: true,
                    visibilityProperty: true,
                  }) &&
                  element.getBoundingClientRect().width > 0 &&
                  element.getBoundingClientRect().height > 0,
              )
            })
          })
        },
        { appOrigin },
      )
    },
  )
  if (!built) {
    await check(buildStep, () => false, 'The project must build successfully.')
    await check(
      emptyStep,
      () => false,
      'The empty app could not be checked because the build failed.',
    )
    diagnostics.blockedChecks = { [emptyStep]: buildStep }
  }
  return failures()
}

export async function use({ requireUse, failures }) {
  await declaresRuntimeAnta(requireUse)
  return failures()
}
