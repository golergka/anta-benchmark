// Grade whether submitted code meets the `Install Anta for CI` task.

import { spawnSync } from 'node:child_process'
import { cp, rm } from 'node:fs/promises'
import { declaresRuntimeAnta } from '../../runner/browser/onboarding.mjs'

export const environment = 'host'

const copy = '/tmp/anta-install-ci-workspace'

export async function behavior({ check, diagnostics, failures }) {
  await check('npm ci succeeds from the submitted lockfile', async () => {
    await rm(copy, { recursive: true, force: true })
    await cp('/workspace', copy, {
      recursive: true,
      filter: (source) =>
        !['node_modules', '.git', 'dist', '.vite', '.next'].includes(
          source.slice(source.lastIndexOf('/') + 1),
        ),
    })
    const result = spawnSync('npm', ['ci', '--no-audit', '--no-fund'], {
      cwd: copy,
      encoding: 'utf8',
      timeout: 180000,
    })
    if (result.error && result.error.code !== 'ETIMEDOUT') throw result.error
    if (result.status === 0) return true
    diagnostics.npmCiError = (
      result.stderr ||
      result.stdout ||
      'npm ci timed out'
    ).slice(-2000)
    return false
  })
  return failures()
}

export async function use({ requireUse, diagnostics, failures }) {
  await declaresRuntimeAnta(requireUse)
  await requireUse(
    'A clean npm ci must succeed to verify the installed package.',
    () => !diagnostics.npmCiError,
  )
  return failures()
}
