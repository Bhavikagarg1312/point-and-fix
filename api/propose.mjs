import fs from 'node:fs'
import { askLLM } from '../packages/server/llm.mjs'
import { buildMessages } from '../packages/server/prompt.mjs'
import { ProposalSchema } from '../packages/server/schema.mjs'
import { checkEdits, applyEdits, stillParses } from '../packages/server/validate.mjs'
import { parseSrc, safePath, extractSnippet } from './_lib.mjs'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  let body = req.body ?? {}
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { return res.status(400).json({ error: 'bad json' }) }
  }

  const parsed = parseSrc(body.src)
  if (!parsed) return res.status(400).json({ error: 'bad src' })

  const complaint = typeof body.complaint === 'string' ? body.complaint.trim().slice(0, 200) : ''
  if (!complaint) return res.status(400).json({ error: 'complaint missing' })

  const full = safePath(parsed.file)
  if (!full) return res.status(400).json({ error: 'bad path' })
  if (!fs.existsSync(full)) return res.status(404).json({ error: 'file not found' })

  const original = fs.readFileSync(full, 'utf8')
  let ctx
  try {
    ctx = extractSnippet(original, parsed.line)
  } catch {
    return res.status(422).json({ error: 'file could not be parsed' })
  }

  const messages = buildMessages({
    snippet: ctx.snippet,
    complaint,
    styles: body.styles ?? {},
    tag: String(body.tag ?? '').slice(0, 20),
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

  const fileLines = original.split(/\r?\n/)
  const problems = checkEdits(check.data, ctx.from, ctx.to, fileLines, parsed.line)
  if (problems.length > 0) {
    return res.status(422).json({ error: 'proposal rejected by validator', problems })
  }

  if (!stillParses(applyEdits(original, check.data))) {
    return res.status(422).json({ error: 'proposal rejected: file would not parse' })
  }

  return res.status(200).json({
    ok: true,
    demo: true,
    proposal: check.data,
    range: { from: ctx.from, to: ctx.to },
    usage: llm.usage,
    model: llm.model,
  })
}