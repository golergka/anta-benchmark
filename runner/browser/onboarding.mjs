// Check Anta installation and run submitted production builds for onboarding.

import { spawn, spawnSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { once } from 'node:events'
import { observePrerender } from './prerender-spy.mts'
import { unavailableRenderer } from './renderer-spy.mts'
import { attachServerRendererSpy } from './server-renderer-spy.mts'
import { recordDiagnostic } from './interaction.mjs'

export class SubmissionBuildError extends Error {
  constructor(message, prerender) {
    super(message)
    this.prerender = prerender
  }
}

export async function declaresRuntimeAnta(requireUse) {
  return requireUse(
    'Declare @antadesign/anta in package.json dependencies.',
    async () => {
      let manifest
      try {
        manifest = JSON.parse(await readFile('/workspace/package.json', 'utf8'))
      } catch (error) {
        if (error.code === 'ENOENT' || error instanceof SyntaxError)
          return false
        throw error
      }
      const version = manifest?.dependencies?.['@antadesign/anta']
      return typeof version === 'string' && version.trim().length > 0
    },
  )
}

export async function productionApp(mode, run) {
  const command = mode === 'next' ? 'next' : 'vite'
  const buildCommand =
    mode === 'project-build' ? 'npm' : `./node_modules/.bin/${command}`
  const buildArgs = mode === 'project-build' ? ['run', 'build'] : ['build']
  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }
  const runBuild = (buildEnv) =>
    spawnSync(buildCommand, buildArgs, {
      cwd: '/workspace',
      env: buildEnv,
      encoding: 'utf8',
    })
  const { result: build, prerender } =
    mode === 'next'
      ? observePrerender(env, runBuild)
      : { result: runBuild(env) }
  if (build.error) throw build.error
  if (build.status === null)
    throw new Error(`App build process terminated (${build.signal})`)
  if (build.status !== 0) {
    const output = [build.stdout, build.stderr].filter(Boolean).join('\n')
    throw new SubmissionBuildError(output || 'App build failed', prerender)
  }
  const port = await new Promise((resolve) => {
    const socket = createServer().listen(0, '127.0.0.1', () => {
      const { port } = socket.address()
      socket.close(() => resolve(port))
    })
  })
  const args =
    mode === 'next'
      ? ['start', '-H', '127.0.0.1', '-p', port]
      : ['preview', '--host', '127.0.0.1', '--port', port, '--strictPort']
  const spawnServer = (inspect = false) =>
    spawn(
      inspect ? process.execPath : `./node_modules/.bin/${command}`,
      inspect
        ? [
            '--inspect-brk=127.0.0.1:0',
            './node_modules/next/dist/bin/next',
            ...args,
          ]
        : args,
      {
        cwd: '/workspace',
        env,
        stdio: inspect ? ['ignore', 'ignore', 'pipe'] : 'ignore',
      },
    )
  let server = spawnServer(mode === 'next')
  let serverRenderer
  const origin = `http://127.0.0.1:${port}`
  try {
    if (mode === 'next') {
      try {
        serverRenderer = await attachServerRendererSpy(server)
      } catch {
        if (server.exitCode === null && server.signalCode === null) {
          const exited = once(server, 'exit')
          server.kill()
          await exited
        }
        server = spawnServer()
        serverRenderer = { snapshot: unavailableRenderer, close() {} }
      }
    }
    for (let attempt = 0; attempt < 100; attempt++) {
      if (
        // Any HTTP response establishes readiness. Grade the submitted page
        // separately, including a route that responds with an error.
        await fetch(origin, {
          redirect: 'manual',
          signal: AbortSignal.timeout(1000),
        }).then(
          async (response) => {
            await response.body?.cancel()
            return true
          },
          () => false,
        )
      )
        return await run(origin, {
          readServerRenderer: serverRenderer?.snapshot,
          prerender,
        })
      if (server.exitCode !== null) break
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
    throw new Error('The production server did not start')
  } finally {
    serverRenderer?.close()
    server.kill()
  }
}

export async function checkProductionBuild(mode, run) {
  try {
    await productionApp(mode, run)
    return true
  } catch (error) {
    if (!(error instanceof SubmissionBuildError)) throw error
    recordDiagnostic(error, 'Production build')
    return false
  }
}

// Production bundles do not expose a source URL for each constructor.
export function onboardingUseCheck(page, requireUse) {
  return async function uses(tags, message, locator) {
    if (
      !Array.isArray(tags) ||
      !tags.length ||
      typeof message !== 'string' ||
      !message.trim()
    ) {
      throw new TypeError('uses needs component names and a failure message')
    }
    let failure
    let passed
    try {
      if (locator) {
        const states = await locator.filter({ visible: true }).evaluateAll(
          (elements, names) =>
            elements.map((element) => {
              for (let current = element; current;) {
                const tag = current.localName
                if (names.includes(tag)) {
                  const constructor = customElements.get(tag)
                  return {
                    tag,
                    registered: !!constructor && current instanceof constructor,
                  }
                }
                current = current.parentElement ?? current.getRootNode().host
              }
              return { tag: element.localName, registered: false }
            }),
          tags,
        )
        if (states.length !== 1) {
          failure = `Found ${states.length} visible controls.`
        } else {
          const [state] = states
          passed = state.registered
          failure = tags.includes(state.tag)
            ? `${state.tag} is not registered.`
            : `Found ${state.tag}, expected ${tags.join(' or ')}.`
        }
      } else {
        const states = await page.evaluate(
          (names) =>
            names.map((tag) => ({
              tag,
              present: !!document.querySelector(tag),
              registered: !!customElements.get(tag),
            })),
          tags,
        )
        passed = states.some((state) => state.present && state.registered)
        failure = states
          .map(
            ({ tag, present, registered }) =>
              `${tag}: ${!present ? 'not found' : !registered ? 'not registered' : 'found'}.`,
          )
          .join(' ')
      }
    } catch (error) {
      return requireUse(message, () => {
        throw error
      })
    }
    return requireUse(`${message} ${failure}`, () => passed === true)
  }
}
