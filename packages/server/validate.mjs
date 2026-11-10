export function checkEdits(proposal, from, to, lines) {
  const problems = []
  const seen = new Set()

  for (const e of proposal.edits) {
    if (e.line < from || e.line > to) {
      problems.push(`line ${e.line} is outside ${from}-${to}`)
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
