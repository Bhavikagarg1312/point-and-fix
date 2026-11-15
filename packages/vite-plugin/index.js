import path from 'node:path'
import { parse } from '@babel/parser'
import _traverse from '@babel/traverse'
import MagicString from 'magic-string'

const traverse = _traverse.default ?? _traverse

const DASHBOARD_ORIGIN = process.env.PF_DASHBOARD_ORIGIN ?? 'http://localhost:5174'

const CLIENT_SCRIPT = `
document.addEventListener('click', function (e) {
  if (window.parent === window) return;
  var el = e.target.closest('[data-src]');
  if (!el) return;
  e.preventDefault();
  e.stopPropagation();
  var cs = getComputedStyle(el);
  var r = el.getBoundingClientRect();
  window.parent.postMessage({
    type: 'pf:select',
    src: el.getAttribute('data-src'),
    tag: el.tagName.toLowerCase(),
    text: (el.textContent || '').trim().slice(0, 80),
    styles: {
      fontSize: cs.fontSize,
      color: cs.color,
      backgroundColor: cs.backgroundColor,
      padding: cs.padding
    },
    box: { x: r.x, y: r.y, width: r.width, height: r.height }
  }, '${DASHBOARD_ORIGIN}');
}, true);
`

export default function pointAndFix() {
  let root = process.cwd()

  return {
    name: 'point-and-fix',
    enforce: 'pre',

    configResolved(config) {
      root = config.root
    },

    transformIndexHtml() {
      return [{ tag: 'script', children: CLIENT_SCRIPT, injectTo: 'body' }]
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