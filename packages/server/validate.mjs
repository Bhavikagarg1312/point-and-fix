import { parse } from '@babel/parser'

export function checkEdits(proposal, from, to, lines, targetLine = null) {
  const problems = []
  const seen = new Set()

  for (const e of proposal.edits) {
    if (e.line < from || e.line > to) {
      problems.push(`line ${e.line} is outside ${from}-${to}`)
      continue
    }
    if (targetLine !== null && e.line !== Number(targetLine)) {
      problems.push(`line ${e.line} is not the clicked line ${targetLine}`)
      continue
    }
    if (seen.has(e.line)) {
      problems.push(`line ${e.line} edited twice`)
      continue
    }
    seen.add(e.line)

    const text = lines[e.line - 1] ?? ''
    if (!text.includes(e.old)) {
      problems.push(`line ${e.line}: old text not found`)
    }
    if (/[\r\n]/.test(e.new)) {
      problems.push(`line ${e.line}: new text has a line break`)
    }
  }
  return problems
}


export function applyEdits(code, proposal) {
  const lines = code.split(/\r?\n/)
  for (const e of proposal.edits) {
    lines[e.line - 1] = lines[e.line - 1].replace(e.old, () => e.new)
  }
  return lines.join('\n')
}

export function stillParses(code) {
  try {
    parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] })
    return true
  } catch {
    return false
  }
}