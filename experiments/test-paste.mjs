// Local test for the paste engine.
//   node experiments/test-paste.mjs            -> no AI call, no cost (rules + rate limit only)
//   node --env-file=packages/server/.env experiments/test-paste.mjs --live
//                                              -> also ONE real fix call (about 700 tokens)
import propose from '../api/propose-paste.mjs'
import generate from '../api/generate.mjs'

const LIVE = process.argv.includes('--live')

const GOOD = [
  "import { useState } from 'react'",
  '',
  'export default function App() {',
  "  const [unit, setUnit] = useState('C')",
  "  const temp = unit === 'C' ? 31 : 88",
  '  return (',
  "    <div style={{ fontFamily: 'sans-serif', padding: 24, background: '#ffffff', color: '#111827' }}>",
  "      <h1 style={{ fontSize: 28 }}>Delhi</h1>",
  "      <p style={{ fontSize: 40 }}>{temp} degrees {unit}</p>",
  "      <p style={{ fontSize: 11, color: '#d1d5db' }}>Updated just now</p>",
  "      <button style={{ padding: 4, fontSize: 11 }} onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}>Switch unit</button>",
  '    </div>',
  '  )',
  '}',
  '',
].join('\n')

const MULTILINE = GOOD.replace(
  "<button style={{ padding: 4, fontSize: 11 }} onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}>",
  "<button\n        style={{ padding: 4, fontSize: 11 }}\n        onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}\n      >",
)

function pos(code, needle) {
  const lines = code.split('\n')
  const i = lines.findIndex((l) => l.includes(needle))
  const col = lines[i].indexOf('<' + needle.split('<')[1].split(/[ >]/)[0])
  return `${PASTED}:${i + 1}:${col}`
}

const PASTED = 'pasted.tsx'
let n = 0
function req(body, ip) {
  n++
  return { method: 'POST', headers: { 'x-forwarded-for': ip ?? `10.0.0.${n}` }, body }
}
function res() {
  return {
    code: 0,
    body: null,
    status(c) { this.code = c; return this },
    json(o) { this.body = o; return this },
  }
}

let failed = 0
async function check(name, handler, request, wantStatus, wantText) {
  const r = res()
  await handler(request, r)
  const text = JSON.stringify(r.body)
  const ok = r.code === wantStatus && (!wantText || text.includes(wantText))
  if (!ok) failed++
  console.log((ok ? 'PASS ' : 'FAIL ') + name + '  -> ' + r.code + ' ' + text.slice(0, 120))
  return r
}

const smallP = pos(GOOD, '<p style={{ fontSize: 11')
const btnMulti = pos(MULTILINE, '<button')

await check('GET not allowed', propose, { method: 'GET', headers: {} }, 405)
await check('code missing', propose, req({ src: smallP, complaint: 'x', tag: 'p' }), 400, 'code missing')
await check('bad json string', propose, req('{not json'), 400, 'bad json')
await check('over 20 KB', propose, req({ code: 'a'.repeat(20500), src: smallP, complaint: 'x', tag: 'p' }), 413)
await check('other import', propose, req({ code: "import x from 'lodash'\n" + GOOD, src: smallP, complaint: 'x', tag: 'p' }), 422, 'Only react imports')
await check('dynamic import', propose, req({ code: GOOD.replace('const temp', "import('x'); const temp"), src: smallP, complaint: 'x', tag: 'p' }), 422, 'Only react imports')
await check('require call', propose, req({ code: GOOD.replace('const temp', "require('fs'); const temp"), src: smallP, complaint: 'x', tag: 'p' }), 422, 'Only react imports')
await check('no export default', propose, req({ code: GOOD.replace('export default ', ''), src: smallP, complaint: 'x', tag: 'p' }), 422, 'export default')
await check('syntax error', propose, req({ code: 'export default function ( {', src: smallP, complaint: 'x', tag: 'p' }), 422, 'could not be parsed')
await check('bad src (other file)', propose, req({ code: GOOD, src: 'src/pages/d01.tsx:3:3', complaint: 'x', tag: 'p' }), 400, 'bad src')
await check('complaint missing', propose, req({ code: GOOD, src: smallP, tag: 'p' }), 400, 'complaint missing')
await check('bad tag', propose, req({ code: GOOD, src: smallP, complaint: 'x', tag: 'p><script' }), 400, 'bad tag')
await check('element not found', propose, req({ code: GOOD, src: `${PASTED}:1:0`, complaint: 'x', tag: 'p' }), 422, 'not found')
await check('multi-line tag', propose, req({ code: MULTILINE, src: btnMulti, complaint: 'button too small', tag: 'button' }), 422, 'one line')

// rate limit: 10 allowed per IP, the 11th is refused (these fail early, so no AI call happens)
const sameIp = '203.0.113.9'
let last
for (let i = 0; i < 11; i++) {
  last = res()
  await propose(req({ src: 'x' }, sameIp), last)
}
const rl = last.code === 429
if (!rl) failed++
console.log((rl ? 'PASS ' : 'FAIL ') + 'rate limit: 11th request from one IP -> ' + last.code)
await check('generate: prompt missing', generate, req({}), 400, 'prompt missing')

if (LIVE) {
  const r = await check('LIVE real fix (fontSize/color)', propose, req({
    code: GOOD, src: smallP, complaint: 'font too small and low contrast', tag: 'p',
    styles: { fontSize: '11px', color: 'rgb(209, 213, 219)', backgroundColor: 'rgba(0, 0, 0, 0)' },
  }), 200)
  if (r.code === 200) {
    console.log('proposal:', JSON.stringify(r.body.proposal))
    console.log('range:', r.body.range, 'totalLines:', r.body.totalLines, 'tokens:', JSON.stringify(r.body.usage))
    const a = GOOD.split('\n'), b = r.body.fixedCode.split('\n')
    a.forEach((l, i) => { if (l !== b[i]) console.log(`line ${i + 1}:\n  - ${l}\n  + ${b[i]}`) })
  }
} else {
  console.log('(skipped live AI test; add --live to run it)')
}

console.log(failed === 0 ? '\nALL PASSED' : `\n${failed} FAILED`)
process.exit(failed === 0 ? 0 : 1)