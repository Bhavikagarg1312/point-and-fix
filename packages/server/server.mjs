import Fastify from 'fastify'
import { randomBytes } from 'node:crypto'
import path from 'node:path'
import fs from 'node:fs'
import { parse } from '@babel/parser'
import _traverse from '@babel/traverse'

const PORT = 5175
const HOST = '127.0.0.1'
const ALLOWED_ORIGIN = 'http://localhost:5174'
const ALLOWED_HOSTS = [`127.0.0.1:${PORT}`, `localhost:${PORT}`]
const TOKEN = randomBytes(24).toString('hex')
const SITE_ROOT = path.resolve('..', '..', 'sample-site')
const ALLOWED_EXT = ['.tsx', '.jsx']
const traverse = _traverse.default ?? _traverse
const MAX_LINES = 20

const app = Fastify()

app.addHook('onRequest', async (request, reply) => {
  // Check 1: Host
  if (!ALLOWED_HOSTS.includes(request.headers.host ?? '')) {
    return reply.code(403).send({ error: 'bad host' })
  }

  // Check 2: Origin
  const origin = request.headers.origin
  if (origin && origin !== ALLOWED_ORIGIN) {
    return reply.code(403).send({ error: 'bad origin' })
  }
  if (origin) {
    reply.header('Access-Control-Allow-Origin', origin)
    reply.header('Access-Control-Allow-Headers', 'content-type, x-pf-token')
    reply.header('Vary', 'Origin')
  }

  // Browser "preflight" question: answer yes, with no body
  if (request.method === 'OPTIONS') {
    return reply.code(204).send()
  }

  // Check 3: Token
  if (request.headers['x-pf-token'] !== TOKEN) {
    return reply.code(401).send({ error: 'bad token' })
  }
})

app.get('/health', async () => ({ ok: true }))
function parseSrc(src) {
  if (typeof src !== 'string') return null
  const parts = src.split(':')
  const col = Number(parts.pop())
  const line = Number(parts.pop())
  const file = parts.join(':')
  if (!file || !Number.isInteger(line) || !Number.isInteger(col)) return null
  if (line < 1 || col < 0) return null
  return { file, line, col }
}

function safePath(file) {
  if (path.isAbsolute(file)) return null
  if (file.split(/[\\/]/).includes('..')) return null
  if (!ALLOWED_EXT.includes(path.extname(file))) return null
  const full = path.resolve(SITE_ROOT, file)
  if (!full.startsWith(SITE_ROOT + path.sep)) return null
  return full
}

function extractSnippet(code, line) {
  const ast = parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] })
  let best = null

  traverse(ast, {
    Function(p) {
      const { start, end } = p.node.loc
      if (line < start.line || line > end.line) return
      // sabse chhota (andar wala) function jeetega
      if (!best || start.line >= best.start) {
        best = { start: start.line, end: end.line }
      }
    },
  })

  if (!best) best = { start: line, end: line }

  let from = best.start
  let to = best.end
  if (to - from + 1 > MAX_LINES) {
    // hard cap: clicked line ke aas-paas MAX_LINES lines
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

app.post('/context', async (request, reply) => {
  const parsed = parseSrc(request.body?.src)
  if (!parsed) return reply.code(400).send({ error: 'bad src' })

  const full = safePath(parsed.file)
  if (!full) return reply.code(400).send({ error: 'bad path' })

  if (!fs.existsSync(full)) return reply.code(404).send({ error: 'file not found' })

    const code = fs.readFileSync(full, 'utf8')
  let result
  try {
    result = extractSnippet(code, parsed.line)
  } catch {
    return reply.code(422).send({ error: 'file could not be parsed' })
  }
  return { ok: true, file: parsed.file, line: parsed.line, col: parsed.col, ...result }
})

await app.listen({ host: HOST, port: PORT })
console.log(`Server running at http://${HOST}:${PORT}`)
console.log(`Token: ${TOKEN}`)