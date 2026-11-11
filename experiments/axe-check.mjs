import { chromium } from 'playwright'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const axePath = require.resolve('axe-core/axe.min.js')

const url = process.argv[2] ?? 'http://localhost:5173'
const browser = await chromium.launch()
const page = await browser.newPage({ colorScheme: process.argv[3] ?? 'light' })
await page.goto(url)
await page.addScriptTag({ path: axePath })

const result = await page.evaluate(async () => {
  const r = await axe.run({ runOnly: ['color-contrast', 'target-size'] })
  return r.violations.map((v) => ({
    rule: v.id,
    nodes: v.nodes.map((n) => n.target.join(' ')),
  }))
})
console.log(JSON.stringify(result, null, 2))

const sizes = await page.evaluate(() =>
  ['h1', 'h2', 'h3', 'a', 'p', 'input', 'button'].map((t) => {
    const el = document.querySelector(t)
    if (!el) return null
    const r = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return { tag: t, w: Math.round(r.width), h: Math.round(r.height), fontSize: cs.fontSize, color: cs.color }
  })
)
console.log(sizes.filter(Boolean))
await browser.close()