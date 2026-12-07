// Match composed components and series factories that have no distinct DOM host.

import { parse } from '/opt/benchmark/node_modules/acorn/dist/acorn.mjs'
import { transformWithOxc } from '/workspace/node_modules/vite/dist/node/index.js'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

function* syntaxNodes(value) {
  if (!value || typeof value !== 'object') return
  if (value.type) yield value
  for (const child of Object.values(value)) yield* syntaxNodes(child)
}

async function appModules() {
  const directory = '/workspace/src'
  const entries = await readdir(directory, {
    recursive: true,
    withFileTypes: true,
  }).catch((error) => {
    if (error.code === 'ENOENT') return []
    throw error
  })
  return Promise.all(
    entries
      .filter(
        (entry) =>
          entry.isFile() &&
          /\.[cm]?[jt]sx?$/.test(entry.name) &&
          !entry.name.endsWith('.d.ts'),
      )
      .map(async (entry) => {
        const file = join(entry.parentPath, entry.name)
        const source = await readFile(file, 'utf8')
        try {
          const { code } = await transformWithOxc(source, file, {
            jsx: { runtime: 'automatic' },
          })
          return [
            ...syntaxNodes(
              parse(code, { ecmaVersion: 'latest', sourceType: 'module' }),
            ),
          ]
        } catch (error) {
          // A file which cannot be parsed supplies no evidence of a JSX call.
          if (error instanceof SyntaxError || error.errors?.length) return []
          throw error
        }
      }),
  )
}

let modules

async function callsExport(exportName, packageName, jsx) {
  modules ??= appModules()
  return (await modules).some((nodes) => {
    const imports = nodes.filter((node) => node.type === 'ImportDeclaration')
    const specifiers = imports
      .filter(
        ({ source }) =>
          source.value === packageName ||
          source.value.startsWith(`${packageName}/`),
      )
      .flatMap((node) => node.specifiers)
    const bindings = new Set(
      specifiers
        .filter((node) => node.imported?.name === exportName)
        .map((node) => node.local.name),
    )
    const namespaces = new Set(
      specifiers
        .filter((node) => node.type === 'ImportNamespaceSpecifier')
        .map((node) => node.local.name),
    )
    const matchesExport = (expression) =>
      bindings.has(expression?.name) ||
      (expression?.type === 'MemberExpression' &&
        namespaces.has(expression.object.name) &&
        (expression.property.name === exportName ||
          expression.property.value === exportName))
    if (!jsx) {
      return nodes.some(
        (node) => node.type === 'CallExpression' && matchesExport(node.callee),
      )
    }
    const factories = new Set(
      imports
        .filter(({ source }) =>
          /^(?:react|preact|@antadesign\/anta)(?:\/|$)/.test(source.value),
        )
        .flatMap((node) => node.specifiers)
        .filter((node) =>
          ['createElement', 'h', 'jsx', 'jsxs', 'jsxDEV'].includes(
            node.imported?.name,
          ),
        )
        .map((node) => node.local.name),
    )
    return nodes.some((node) => {
      if (node.type !== 'CallExpression') return false
      const {
        callee,
        arguments: [element],
      } = node
      if (
        !factories.has(callee.name) &&
        callee.property?.name !== 'createElement'
      )
        return false
      return matchesExport(element)
    })
  })
}

export function usesAntaJsx(exportName, packageName = '@antadesign/anta') {
  return callsExport(exportName, packageName, true)
}

export function usesAntaCall(exportName, packageName) {
  return callsExport(exportName, packageName, false)
}
