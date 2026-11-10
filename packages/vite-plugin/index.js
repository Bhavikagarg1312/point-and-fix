import path from 'node:path'
import { parse } from '@babel/parser'
import _traverse from '@babel/traverse'
import MagicString from 'magic-string'

const traverse = _traverse.default ?? _traverse

export default function pointAndFix() {
  let root = process.cwd()

  return {
    name: 'point-and-fix',
    apply: 'serve',
    enforce: 'pre',

    configResolved(config) {
      root = config.root
    },

    transform(code, id) {
      const file = id.split('?')[0]
      if (!/\.(jsx|tsx)$/.test(file)) return null
      if (file.includes('node_modules')) return null

      const relative = path.relative(root, file).split(path.sep).join('/')
      const ast = parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] })
      const s = new MagicString(code)

      traverse(ast, {
        JSXOpeningElement(p) {
          const { line, column } = p.node.loc.start
          s.appendLeft(p.node.name.end, ` data-src="${relative}:${line}:${column}"`)
        },
      })

      return { code: s.toString(), map: s.generateMap({ hires: true, source: file }) }
    },
  }
}