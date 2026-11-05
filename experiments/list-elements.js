import fs from 'node:fs'
import { parse } from '@babel/parser'
import _traverse from '@babel/traverse'

const traverse = _traverse.default ?? _traverse

const file = '../sample-site/src/App.tsx'
const code = fs.readFileSync(file, 'utf8')

const ast = parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] })

traverse(ast, {
  JSXOpeningElement(path) {
    const name = path.node.name.name
    const { line, column } = path.node.loc.start
    console.log(`<${name}>  line ${line}, column ${column}`)
  },
})