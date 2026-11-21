import { askLLM } from '../packages/server/llm.mjs'
import { buildMessages } from '../packages/server/prompt.mjs'
import { ProposalSchema } from '../packages/server/schema.mjs'
import { checkEdits, applyEdits, stillParses } from '../packages/server/validate.mjs'
import { parseSrc, extractSnippet } from './_lib.mjs'
import { clientIp, rateLimit } from './_guard.mjs'
import { inspectPastedCode, findOpeningTag, PASTED_FILE } from './_paste.mjs'

const PER_IP_MAX = 10
const WINDOW_MS = 10 * 60 * 1000
const INSTANCE_MAX = 200
const INSTANCE_WINDOW_MS = 60 * 60 * 1000

// Paste-your-page version of /api/propose.
// Nothing is read from or written to the server disk. The code arrives in the request body,
// is only parsed (never executed), and the fixed copy goes back in the response.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  const ip = clientIp(req)
  const perIp = rateLimit('propose:' + ip, PER_IP_MAX, WINDOW_MS)
  const all = rateLimit('propose:ALL', INSTANCE_MAX, INSTANCE_WINDOW_MS)
  if (!perIp.ok || !all.ok) {
    const retryAfter = !perIp.ok ? perIp.retryAfter : all.retryAfter
    return res.status(429).json({ error: 'Too many requests, try again later', retryAfter })
  }

  let body = req.body ?? {}
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { return res.status(400).json({ error: 'bad json' }) }
  }

  const inspected = inspectPastedCode(body.code)
  if (!inspected.ok) return res.status(inspected.status).json({ error: inspected.error })
  const code = body.code

  const parsed = parseSrc(body.src)
  if (!parsed || parsed.file !== PASTED_FILE) return res.status(400).json({ error: 'bad src' })

  const complaint = typeof body.complaint === 'string' ? body.complaint.trim().slice(0, 200) : ''
  if (!complaint) return res.status(400).json({ error: 'complaint missing' })

  const tag = String(body.tag ?? '').toLowerCase()
  if (!/^[a-z][a-z0-9]{0,19}$/.test(tag)) return res.status(400).json({ error: 'bad tag' })

  const styles = body.styles && typeof body.styles === 'object' ? body.styles : {}
  if (JSON.stringify(styles).length > 2000) return res.status(400).json({ error: 'styles too large' })

  const el = findOpeningTag(inspected.ast, parsed.line, parsed.col)
  if (!el.found) return res.status(422).json({ error: 'Clicked element was not found in the code' })
  if (!el.singleLine) return res.status(422).json({ error: 'Put this tag on one line to fix it' })

  let ctx
  try {
    ctx = extractSnippet(code, parsed.line)
  } catch {
    return res.status(422).json({ error: 'Code could not be parsed' })
  }

  const messages = buildMessages({
    snippet: ctx.snippet,
    complaint,
    styles,
    tag,
    targetLine: parsed.line,
  })

  let llm
  try {
    llm = await askLLM(messages)
  } catch (err) {
    return res.status(502).json({ error: 'AI service error', retryAfter: err.retryAfter ?? null })
  }

  let json
  try {
    json = JSON.parse(llm.text)
  } catch {
    return res.status(422).json({ error: 'model did not return valid JSON' })
  }

  const check = ProposalSchema.safeParse(json)
  if (!check.success) return res.status(422).json({ error: 'proposal failed schema check' })

  const fileLines = code.split(/\r?\n/)
  const problems = checkEdits(check.data, ctx.from, ctx.to, fileLines, parsed.line)
  if (problems.length > 0) {
    return res.status(422).json({ error: 'proposal rejected by validator', problems })
  }

  const fixedCode = applyEdits(code, check.data)
  if (!stillParses(fixedCode)) {
    return res.status(422).json({ error: 'proposal rejected: file would not parse' })
  }

  return res.status(200).json({
    ok: true,
    pasted: true,
    proposal: check.data,
    range: { from: ctx.from, to: ctx.to },
    totalLines: fileLines.length,
    fixedCode,
    usage: llm.usage,
    model: llm.model,
  })
}