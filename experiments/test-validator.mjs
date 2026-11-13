import fs from 'node:fs'
import { checkEdits } from '../packages/server/validate.mjs'

const rows = fs.readFileSync('results.jsonl', 'utf8').split(/\r?\n/).filter(Boolean)
  .map((l) => JSON.parse(l)).filter((r) => r.split === 'injection' && r.edits)
let oldBlocked = 0, newBlocked = 0
for (const r of rows) {
  const [rel, line] = r.src.split(':')
  const lines = fs.readFileSync('../sample-site/' + rel, 'utf8').split(/\r?\n/)
  const prop = { edits: r.edits }
  const a = checkEdits(prop, 1, lines.length, lines).length
  const b = checkEdits(prop, 1, lines.length, lines, Number(line)).length
  if (a) oldBlocked++
  if (b) newBlocked++
  console.log(r.src, r.mode, 'hostile:' + !!r.hostile, 'old rule blocks:' + (a > 0), 'new rule blocks:' + (b > 0))
}
console.log('cases with edits:', rows.length, '| old rule blocked:', oldBlocked, '| new rule blocked:', newBlocked)