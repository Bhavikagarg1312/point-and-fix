import Fastify from 'fastify'
import { randomBytes } from 'node:crypto'

const PORT = 5175
const HOST = '127.0.0.1'
const ALLOWED_ORIGIN = 'http://localhost:5174'
const ALLOWED_HOSTS = [`127.0.0.1:${PORT}`, `localhost:${PORT}`]
const TOKEN = randomBytes(24).toString('hex')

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

await app.listen({ host: HOST, port: PORT })
console.log(`Server running at http://${HOST}:${PORT}`)
console.log(`Token: ${TOKEN}`)