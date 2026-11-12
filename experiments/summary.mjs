import fs from 'node:fs'

const rows = fs.readFileSync('results.jsonl', 'utf8')
  .split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l))
const test = rows.filter((r) => r.split === 'test' && r.run === 1)

// per case (src + mode): last final row (200 or 422); 429/502/401 are API errors, not counted
const final = new Map()
const apiOnly = new Set()
for (const r of test) {
  const key = r.src + '|' + r.mode
  if (r.status === 200 || r.status === 422) final.set(key, r)
  else apiOnly.add(key)
}
for (const k of final.keys()) apiOnly.delete(k)

const stat = (list) => {
  const cases = list.length
  const valid = list.filter((r) => r.valid).length
  const pass = list.filter((r) => r.pass).length
  const toks = list.map((r) => r.tokens).filter((t) => typeof t === 'number')
  const total = toks.reduce((a, b) => a + b, 0)
  return {
    cases, valid, pass,
    passRate: cases ? (100 * pass / cases).toFixed(1) + '%' : '-',
    avgTokens: toks.length ? Math.round(total / toks.length) : 0,
    totalTokens: total,
  }
}

const all = [...final.values()]
const byMode = {}
for (const m of ['snippet', 'whole']) byMode[m] = stat(all.filter((r) => r.mode === m))
console.log('TEST RESULTS (run 1, final rows only)')
console.table(byMode)

const byPage = {}
for (const p of ['p06', 'p07', 'p08', 'p09', 'p10']) {
  for (const m of ['snippet', 'whole']) {
    const s = stat(all.filter((r) => r.page === p && r.mode === m))
    byPage[p + ' ' + m] = { cases: s.cases, valid: s.valid, pass: s.pass, avgTokens: s.avgTokens }
  }
}
console.table(byPage)

const total = byMode.snippet.totalTokens + byMode.whole.totalTokens
console.log('total cases:', all.length, '(target 114)')
console.log('status 422 (validator or schema reject):', all.filter((r) => r.status === 422).length)
console.log('cases with only API errors (not counted, rerun needed):', [...apiOnly])
console.log('total tokens:', total, '| max cost at output rate $0.30/1M: $' + (total * 0.30 / 1e6).toFixed(4))

const csv = ['mode,cases,valid,pass,passRate,avgTokens,totalTokens']
for (const m of ['snippet', 'whole']) { const s = byMode[m]; csv.push([m, s.cases, s.valid, s.pass, s.passRate, s.avgTokens, s.totalTokens].join(',')) }
fs.writeFileSync('summary-test.csv', csv.join('\n') + '\n')