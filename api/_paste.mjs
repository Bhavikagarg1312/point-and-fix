import { parse } from '@babel/parser'
import _traverse from '@babel/traverse'

const traverse = _traverse.default ?? _traverse

export const MAX_CODE_BYTES = 20480
export const PASTED_FILE = 'pasted.tsx'

// The server NEVER runs pasted code. It only parses it to check the rules below.
// Returns { ok: true, ast } or { ok: false, status, error }.
export function inspectPastedCode(code) {
  if (typeof code !== 'string' || code.trim() === '') {
    return { ok: false, status: 400, error: 'code missing' }
  }
  if (Buffer.byteLength(code, 'utf8') > MAX_CODE_BYTES) {
    return { ok: false, status: 413, error: 'Code is over the 20 KB limit' }
  }

  let ast
  try {
    ast = parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] })
  } catch {
    return { ok: false, status: 422, error: 'Code could not be parsed' }
  }

  let defaultExports = 0
  for (const node of ast.program.body) {
    if (node.type === 'ImportDeclaration' && node.source.value !== 'react') {
      return { ok: false, status: 422, error: 'Only react imports are supported' }
    }
    if (node.type === 'ExportDefaultDeclaration') defaultExports++
  }
  if (defaultExports !== 1) {
    return { ok: false, status: 422, error: 'Exactly one export default component is needed' }
  }

  // dynamic import() and require() are not allowed either
  let blocked = false
  traverse(ast, {
    enter(p) { if (p.node.type === 'Import' || p.node.type === 'ImportExpression') blocked = true },
    CallExpression(p) {
      if (p.node.callee.type === 'Identifier' && p.node.callee.name === 'require') blocked = true
    },
  })
  if (blocked) {
    return { ok: false, status: 422, error: 'Only react imports are supported' }
  }

  return { ok: true, ast }
}

// Finds the JSX opening tag that starts at line:col (the browser Babel plugin used the same numbers).
// Returns { found: false } or { found: true, singleLine: boolean, name: string }.
export function findOpeningTag(ast, line, col) {
  let hit = null
  traverse(ast, {
    JSXOpeningElement(p) {
      const loc = p.node.loc
      if (!loc || loc.start.line !== line || loc.start.column !== col) return
      const n = p.node.name
      hit = {
        found: true,
        singleLine: loc.start.line === loc.end.line,
        name: n.type === 'JSXIdentifier' ? n.name : '',
      }
      p.stop()
    },
  })
  return hit ?? { found: false }
}