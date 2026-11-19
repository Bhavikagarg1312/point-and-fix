import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const run = (cmd, cwd, env = {}) =>
  execSync(cmd, { cwd: path.join(root, cwd), stdio: 'inherit', env: { ...process.env, ...env } })

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = process.env.PF_DASHBOARD_ORIGIN ?? (host ? 'https://' + host : 'http://localhost:3000')
console.log('dashboard origin:', origin)

for (const d of ['packages/vite-plugin', 'sample-site', 'packages/dashboard']) run('pnpm install', d)

run('pnpm exec vite build', 'sample-site', { PF_BASE: '/site/', PF_DASHBOARD_ORIGIN: origin })
run('pnpm run build', 'packages/dashboard', { VITE_DEMO: '1', VITE_SITE_URL: '/site/', VITE_SERVER_URL: '/api' })

const out = path.join(root, 'public')
fs.rmSync(out, { recursive: true, force: true })
fs.cpSync(path.join(root, 'packages/dashboard/dist'), out, { recursive: true })
fs.cpSync(path.join(root, 'sample-site/dist'), path.join(out, 'site'), { recursive: true })

console.log('public/index.html:', fs.existsSync(path.join(out, 'index.html')))
console.log('public/site/index.html:', fs.existsSync(path.join(out, 'site', 'index.html')))