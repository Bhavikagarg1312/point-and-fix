import path from 'node:path'
import { parse } from '@babel/parser'
import _traverse from '@babel/traverse'

const traverse = _traverse.default ?? _traverse
const MAX_LINES = 20

export const SITE_ROOT = path.join(process.cwd(), 'sample-site')

export function parseSrc(src) {
  if (typeof src !== 'string') return null
  const parts = src.split(':')
  const col = Number(parts.pop())
  const line = Number(parts.pop())
  const file = parts.join(':')
  if (!file || !Number.isInteger(line) || !Number.isInteger(col)) return null
  if (line < 1 || col < 0) return null
  return { file, line, col }
}

// demo: only src/pages/d*.tsx can be read
export function safePath(file) {
  if (path.isAbsolute(file)) return null
  if (file.split(/[\\/]/).includes('..')) return null
  if (!/^src\/pages\/d\d+\.tsx$/.test(file.split('\\').join('/'))) return null
  const full = path.resolve(SITE_ROOT, file)
  if (!full.startsWith(SITE_ROOT + path.sep)) return null
  return full
}

export function extractSnippet(code, line) {
  const ast = parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] })
  let best = null

  traverse(ast, {
    Function(p) {
      const { start, end } = p.node.loc
      if (line < start.line || line > end.line) return
      if (!best || start.line >= best.start) {
        best = { start: start.line, end: end.line }
      }
    },
  })

  if (!best) best = { start: line, end: line }

  let from = best.start
  let to = best.end
  if (to - from + 1 > MAX_LINES) {
    from = Math.max(best.start, line - Math.floor(MAX_LINES / 2))
    to = Math.min(best.end, from + MAX_LINES - 1)
    from = Math.max(best.start, to - MAX_LINES + 1)
  }

  const lines = code.split(/\r?\n/)
  const snippet = []
  for (let i = from; i <= to; i++) {
    snippet.push(`${i}: ${lines[i - 1]}`)
  }
  return { from, to, snippet: snippet.join('\n') }
}