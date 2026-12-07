// Reject sample-level exception handlers so the runner owns failure reporting.

import { globSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const samples = fileURLToPath(new URL('../samples/', import.meta.url))
for (const grader of globSync('*/grader.mjs', { cwd: samples })) {
  const path = join(samples, grader)
  const source = ts.createSourceFile(
    path,
    readFileSync(path, 'utf8'),
    ts.ScriptTarget.Latest,
    false,
    ts.ScriptKind.JS,
  )
  visit(source)

  function visit(node) {
    if (ts.isCatchClause(node) || handlesRejection(node)) {
      const { line } = source.getLineAndCharacterOfPosition(
        node.getStart(source),
      )
      console.error(
        `${path}:${line + 1} Use a runner helper to handle exceptions.`,
      )
      process.exitCode = 1
    }
    ts.forEachChild(node, visit)
  }
}

function handlesRejection(node) {
  if (!ts.isCallExpression(node)) return false
  const { expression } = node
  const method = ts.isPropertyAccessExpression(expression)
    ? expression.name.text
    : ts.isElementAccessExpression(expression) &&
        ts.isStringLiteral(expression.argumentExpression)
      ? expression.argumentExpression.text
      : undefined
  const rejectionHandler = node.arguments[1]
  return (
    method === 'catch' ||
    (method === 'then' &&
      rejectionHandler &&
      rejectionHandler.kind !== ts.SyntaxKind.NullKeyword &&
      !(
        ts.isIdentifier(rejectionHandler) &&
        rejectionHandler.text === 'undefined'
      ))
  )
}
