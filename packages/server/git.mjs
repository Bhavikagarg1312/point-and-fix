import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(execFile)

async function git(args, cwd) {
  const { stdout } = await run('git', args, { cwd })
  return stdout
}

// file me koi uncommitted change hai ya nahi
export async function isDirty(cwd, file) {
  const out = await git(['status', '--porcelain', '--', file], cwd)
  return out.trim().length > 0
}

// dirty ho to commit karo, warna kuch nahi
export async function checkpoint(cwd, file) {
  if (!(await isDirty(cwd, file))) return false
  await git(['add', '--', file], cwd)
  await git(['commit', '-m', `pf checkpoint: ${file}`, '--', file], cwd)
  return true
}

// file ko last commit wali halat mein wapas lao
export async function restore(cwd, file) {
  await git(['checkout', 'HEAD', '--', file], cwd)
}