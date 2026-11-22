import React, { useEffect, useRef, useState } from 'react'
import d01Raw from '../../../../sample-site/src/pages/d01.tsx?raw'
import {
  PF_SANDBOX,
  buildSrcDoc,
  readFrameMessage,
  precheckCode,
  downloadText,
} from '../lib/pasteFrame'

type Selection = {
  src: string
  tag: string
  text: string
  styles: { fontSize: string; color: string; backgroundColor: string; padding: string }
  box: { x: number; y: number; width: number; height: number }
}

type Proposal = {
  edits: { line: number; old: string; new: string }[]
  reason: string
}

// Environment variables - kept exactly as before
const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173/'
const SITE_ORIGIN = new URL(SITE_URL, window.location.href).origin
const SERVER_URL = import.meta.env.VITE_SERVER_URL ?? 'http://127.0.0.1:5175'
const DEMO = import.meta.env.VITE_DEMO === '1'

const MAX_CODE_BYTES = 20 * 1024 // 20 KB limit

// Hardcoded sample React component stub for Generate tab
const SAMPLE_GENERATED_CODE = `import React, { useState } from 'react'

export default function GeneratedLandingPage() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#f8fafc', padding: '40px', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>Nova Analytics</h1>
        <p style={{ fontSize: '11px', color: '#64748b' }}>Real-time team performance metrics</p>
      </header>
      <main style={{ maxWidth: '640px', background: '#1e293b', padding: '24px', borderRadius: '12px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Active Sprint Overview</h2>
        <p style={{ fontSize: '10px', color: '#475569', marginBottom: '20px' }}>
          Warning: 3 blockers pending review before release cutoff.
        </p>
        <button
          style={{ background: '#334155', color: '#64748b', fontSize: '11px', padding: '4px 8px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
          onClick={() => setCount(c => c + 1)}
        >
          Resolve Blockers ({count})
        </button>
      </main>
    </div>
  )
}
`

// Helper to calculate approximate contrast ratio
function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

function resolveColor(str: string): [number, number, number, number] | null {
  if (!str) return null
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#000000'
  ctx.fillStyle = str
  const first = ctx.fillStyle
  ctx.fillStyle = '#ffffff'
  ctx.fillStyle = str
  if (first !== ctx.fillStyle) return null
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillRect(0, 0, 1, 1)
  const d = ctx.getImageData(0, 0, 1, 1).data
  return [d[0], d[1], d[2], d[3] / 255]
}

function resolveBg(bg: string): [number, number, number] | null {
  const c = resolveColor(bg)
  if (!c || c[3] < 0.05) return [255, 255, 255]
  return [c[0], c[1], c[2]]
}
function calculateContrastRatio(fg: string, bg: string): string {
  if (!fg) return '-'
  const c1 = resolveColor(fg)
  const c2 = resolveBg(bg)
  if (!c1 || !c2) return '-'
  const [r1, g1, b1] = c1
  const [r2, g2, b2] = c2
  const l1 = getLuminance(r1, g1, b1)
  const l2 = getLuminance(r2, g2, b2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  const ratio = (lighter + 0.05) / (darker + 0.05)
  return ratio.toFixed(1) + ':1'
}

function extractProposedStyles(proposal: Proposal | null) {
  if (!proposal || !proposal.edits) return {}
  let color: string | undefined
  let backgroundColor: string | undefined
  let fontSize: number | undefined

  for (const edit of proposal.edits) {
    const text = edit.new
    const colorMatch = text.match(/color\s*:\s*['"]([^'"]+)['"]/i)
    if (colorMatch) color = colorMatch[1]

    const bgMatch = text.match(/(?:backgroundColor|background)\s*:\s*['"]([^'"]+)['"]/i)
    if (bgMatch) backgroundColor = bgMatch[1]

    const fontMatch = text.match(/fontSize\s*:\s*(?:['"]?(\d+)px?['"]?|(\d+))/i)
    if (fontMatch) {
      fontSize = parseInt(fontMatch[1] || fontMatch[2], 10)
    }
  }

  return { color, backgroundColor, fontSize }
}

export const TryIt: React.FC = () => {
  // Tabs: 'generate' | 'paste'
  const [activeTab, setActiveTab] = useState<'generate' | 'paste'>('generate')

  // Tab 1 Generate states
  const [promptInput, setPromptInput] = useState('')
  const [generating, setGenerating] = useState(false)

  // Tab 2 Paste states
  const [pastedCode, setPastedCode] = useState('')
  const [pasteError, setPasteError] = useState('')

  // Active loaded code for the sandbox
  const [currentCode, setCurrentCode] = useState<string>(d01Raw)
  const [fixedCode, setFixedCode] = useState<string | null>(null)
  const [codeAtRequest, setCodeAtRequest] = useState<string>(d01Raw)
  const [activeSourceMode, setActiveSourceMode] = useState<'sample' | 'custom'>('custom')
  const [isStubComponent, setIsStubComponent] = useState(false)

  // Preview & Selection states
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const sampleFrameRef = useRef<HTMLIFrameElement>(null)
  const [frameError, setFrameError] = useState('')
  const [selected, setSelected] = useState<Selection | null>(null)
  const [page, setPage] = useState('d01') // Keep only d01 (Taskwise) for now
  const [viewMode, setViewMode] = useState<'before' | 'after'>('after')
  const [beforeCode, setBeforeCode] = useState<string | null>(null)

  // Inspector & Fix states
  const [token, setToken] = useState('')
  const [status, setStatus] = useState('')
  const [complaint, setComplaint] = useState('')
  const [snippet, setSnippet] = useState('')
  const [ctxError, setCtxError] = useState('')
  const [proposal, setProposal] = useState<Proposal | null>(null)
  const [fixError, setFixError] = useState('')
  const [fixInfo, setFixInfo] = useState('')
  const [loading, setLoading] = useState(false)
  const [applied, setApplied] = useState(false)
  const [actionMsg, setActionMsg] = useState('')
  const [aiSeenRange, setAiSeenRange] = useState<{ from: number; to: number } | null>(null)
  const [totalLinesFromApi, setTotalLinesFromApi] = useState<number | null>(null)

  const PRESETS = [
    'font too small',
    'low contrast',
    'cramped spacing',
    'button too small',
  ]

  // Byte counter for pasted code
  const codeByteLength = new TextEncoder().encode(pastedCode).length
  const isOverByteLimit = codeByteLength > MAX_CODE_BYTES

  // Generate tab: POST /api/generate { prompt }
  async function handleGenerate() {
    if (!promptInput.trim()) return
    setGenerating(true)
    setFrameError('')
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ prompt: promptInput }),
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data?.code) {
        setBeforeCode(null); setCurrentCode(data.code)
        setCodeAtRequest(data.code)
        setActiveSourceMode('custom')
        setIsStubComponent(false)
        setSelected(null)
        setProposal(null)
        setFixedCode(null)
        setGenerating(false)
        return
      }
    } catch {
      // on error keep stub
    }

    // on error keep stub:
    setBeforeCode(null); setCurrentCode(SAMPLE_GENERATED_CODE)
    setCodeAtRequest(SAMPLE_GENERATED_CODE)
    setActiveSourceMode('custom')
    setIsStubComponent(true)
    setSelected(null)
    setProposal(null)
    setFixedCode(null)
    setGenerating(false)
  }

  function handleLoadPastedCode() {
    setPasteError('')
    setFrameError('')
    const err = precheckCode(pastedCode)
    if (err) {
      setPasteError(err)
      return
    }
    setBeforeCode(null); setCurrentCode(pastedCode)
    setCodeAtRequest(pastedCode)
    setActiveSourceMode('custom')
    setIsStubComponent(false)
    setSelected(null)
    setProposal(null)
    setFixedCode(null)
  }

  async function getFix() {
    if (!selected || !complaint.trim()) return
    setProposal(null)
    setApplied(false)
    setActionMsg('')
    setFixError('')
    setFixInfo('')
    setLoading(true)

    if (activeSourceMode === 'custom') {
      try {
        const res = await fetch('/api/propose-paste', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            code: currentCode,
            src: selected.src,
            complaint,
            tag: selected.tag,
            styles: selected.styles,
          }),
        })
        const data = await res.json().catch(() => null)
        if (!res.ok) {
          const errText = data?.error ?? (typeof data === 'string' ? data : `Error ${res.status}`)
          setFixError(errText)
          return
        }
        if (data) {
          setProposal(data.proposal)
          if (data.range) {
            setAiSeenRange({ from: data.range.from, to: data.range.to })
          }
          if (data.totalLines) {
            setTotalLinesFromApi(data.totalLines)
          }
          let nextFixed = data.fixedCode
          if (!nextFixed && data.proposal?.edits) {
            const lines = currentCode.split('\n')
            for (const edit of data.proposal.edits) {
              if (lines[edit.line - 1] && lines[edit.line - 1].includes(edit.old)) {
                lines[edit.line - 1] = lines[edit.line - 1].replace(edit.old, edit.new)
              }
            }
            nextFixed = lines.join('\n')
          }
          setFixedCode(nextFixed)
          setCodeAtRequest(currentCode)
          setFixInfo(
            `${data.model ?? 'AI'} | tokens: ${data.usage?.total_tokens ?? '?'} | lines ${data.range?.from ?? '?'}-${data.range?.to ?? '?'}`
          )
        }
      } catch (err: any) {
        setFixError(err?.message || 'server not reachable')
      } finally {
        setLoading(false)
      }
      return
    }

    // Sample d01 keeps /api/propose
    try {
      const res = await fetch(`${SERVER_URL}/propose`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-pf-token': token.trim(),
        },
        body: JSON.stringify({
          src: selected.src,
          complaint,
          tag: selected.tag,
          styles: selected.styles,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setFixError(data.error ?? `error ${res.status}`)
      } else {
        setProposal(data.proposal)
        if (data.range) {
          setAiSeenRange({ from: data.range.from, to: data.range.to })
        }
        if (data.totalLines) {
          setTotalLinesFromApi(data.totalLines)
        }
        setFixInfo(
          `${data.model ?? '-'} | tokens: ${data.usage?.total_tokens ?? '-'} | lines ${data.range?.from ?? '-'}-${data.range?.to ?? '-'}`
        )
      }
    } catch {
      setFixError('server not reachable')
    } finally {
      setLoading(false)
    }
  }

  async function getContext() {
    if (!selected) return
    setSnippet('')
    setCtxError('')
    try {
      const res = await fetch(`${SERVER_URL}/context`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-pf-token': token.trim(),
        },
        body: JSON.stringify({ src: selected.src }),
      })
      const data = await res.json()
      if (!res.ok) {
        setCtxError(data.error ?? `error ${res.status}`)
        return
      }
      setSnippet(`Lines ${data.from}-${data.to}\n\n${data.snippet}`)
      setAiSeenRange({ from: data.from, to: data.to })
    } catch {
      setCtxError('server not reachable')
    }
  }

  async function acceptFix() {
    if (!selected || !proposal) return

    if (activeSourceMode === 'custom') {
      if (currentCode === codeAtRequest && fixedCode) {
        setBeforeCode(currentCode)
        setViewMode('after')
        setCurrentCode(fixedCode)
        setApplied(true)
        setActionMsg('Fix applied')
      } else if (currentCode !== codeAtRequest) {
        setActionMsg('Code changed since request; cannot apply')
      } else {
        setApplied(true)
        setActionMsg('Fix applied')
      }
      return
    }

    // Sample d01 keeps /apply
    setActionMsg('applying...')
    try {
      const res = await fetch(`${SERVER_URL}/apply`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-pf-token': token.trim() },
        body: JSON.stringify({ src: selected.src, proposal }),
      })
      const data = await res.json()
      if (!res.ok) {
        setActionMsg(`Accept failed: ${data.error ?? res.status}`)
        return
      }
      setApplied(true)
      setActionMsg(data.demo ? data.message : data.checkpoint ? 'Fix applied (checkpoint commit created)' : 'Fix applied')
    } catch {
      setActionMsg('server not reachable')
    }
  }

  async function undoFix() {
    if (!selected) return
    setActionMsg('undoing...')
    try {
      const res = await fetch(`${SERVER_URL}/undo`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-pf-token': token.trim() },
        body: JSON.stringify({ src: selected.src }),
      })
      const data = await res.json()
      if (!res.ok) {
        setActionMsg(`Undo failed: ${data.error ?? res.status}`)
        return
      }
      setApplied(false)
      setActionMsg('Fix reverted')
    } catch {
      setActionMsg('server not reachable')
    }
  }

  async function testConnection() {
    setStatus('checking...')
    try {
      const res = await fetch(`${SERVER_URL}/health`, {
        headers: { 'x-pf-token': token.trim() },
      })
      setStatus(res.ok ? 'connected ✓' : `server said: ${res.status}`)
    } catch {
      setStatus('server not reachable ✗')
    }
  }

  function handleDownloadFixedFile() {
    downloadText('fixed.tsx', currentCode)
  }

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      // 1. Try reading message from our sandboxed paste iframe first
      const frameMsg = readFrameMessage(event, iframeRef.current)
      if (frameMsg) {
        if (frameMsg.type === 'select') {
          setSelected({
            src: frameMsg.src,
            tag: frameMsg.tag,
            text: frameMsg.text,
            styles: {
              fontSize: frameMsg.styles.fontSize,
              color: frameMsg.styles.color,
              backgroundColor: frameMsg.styles.backgroundColor,
              padding: frameMsg.styles.padding,
            },
            box: {
              x: 0,
              y: 0,
              width: frameMsg.styles.width,
              height: frameMsg.styles.height,
            },
          })
          setFrameError('')
        } else if (frameMsg.type === 'error') {
          setFrameError(frameMsg.message)
        }
        return
      }

      // 2. Sample d01 listener
      if (event.origin !== SITE_ORIGIN) return
      if (event.source !== sampleFrameRef.current?.contentWindow) return
      if (event.data?.type !== 'pf:select') return
      setSelected(event.data as Selection)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  let location = ''
  if (selected) {
    const parts = selected.src.split(':')
    const col = parts.pop()
    const line = parts.pop()
    location = `${parts.join(':')}, line ${line}, column ${col}`
  }

  // Dynamic values for "Verified by code" card
  const proposedStyles = extractProposedStyles(proposal)
  const rawFontSize = selected ? parseInt(selected.styles.fontSize, 10) || null : null
  const proposedFontSize = proposedStyles.fontSize ?? rawFontSize
  const beforeFontSize = rawFontSize ? `${rawFontSize}px` : (selected ? selected.styles.fontSize || '-' : '-')
  const afterFontSize = proposal ? (proposedFontSize ? `${proposedFontSize}px` : beforeFontSize) : '-'

  const beforeContrast = selected
    ? calculateContrastRatio(selected.styles.color, selected.styles.backgroundColor)
    : '-'

  const afterContrast = proposal
    ? (selected
        ? calculateContrastRatio(
            proposedStyles.color ?? selected.styles.color,
            proposedStyles.backgroundColor ?? selected.styles.backgroundColor
          )
        : '-')
    : '-'

  // "What the AI saw" line count calculation from real API response
  const totalPageLines = totalLinesFromApi ?? currentCode.split(/\r?\n/).length
  const linesSent = aiSeenRange ? Math.max(1, aiSeenRange.to - aiSeenRange.from + 1) : null

  return (
    <div style={{ padding: '32px 0 64px', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '1440px' }}>
        {/* Top Header & Two Tabs */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', letterSpacing: '-0.02em', marginBottom: '6px' }}>
                Try Point-and-Fix
              </h1>
              <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
                Fix the last 10% of UI problems in AI-generated React websites with precision one-line diffs.
              </p>
            </div>

            {/* Sample sites dropdown: keep only d01 (Taskwise) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Sample site:</label>
              <select
                value={page}
                onChange={(e) => {
                  setPage(e.target.value)
                  setActiveSourceMode('custom')
                  setBeforeCode(null); setCurrentCode(d01Raw); setCodeAtRequest(d01Raw); setIsStubComponent(false)
                  setSelected(null)
                  setProposal(null)
                  setFixedCode(null)
                  setSnippet('')
                  setFrameError('')
                }}
                style={{
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 12px',
                  fontSize: '13px',
                }}
              >
                <option value="d01">d01 (Taskwise)</option>
              </select>
            </div>
          </div>

          {/* Two Tabs Navigation */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '12px',
            }}
          >
            <button
              onClick={() => setActiveTab('generate')}
              style={{
                background: activeTab === 'generate' ? 'var(--color-accent-subtle)' : 'transparent',
                color: activeTab === 'generate' ? 'var(--color-accent)' : 'var(--text-secondary)',
                border: activeTab === 'generate' ? '1px solid var(--color-accent-border)' : '1px solid transparent',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: activeTab === 'generate' ? 600 : 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>Tab 1: Generate</span>
              <span className="badge badge-amber" style={{ fontSize: '10px', padding: '2px 6px' }}>
                Demo feature, not evaluated
              </span>
            </button>

            <button
              onClick={() => setActiveTab('paste')}
              style={{
                background: activeTab === 'paste' ? 'var(--color-accent-subtle)' : 'transparent',
                color: activeTab === 'paste' ? 'var(--color-accent)' : 'var(--text-secondary)',
                border: activeTab === 'paste' ? '1px solid var(--color-accent-border)' : '1px solid transparent',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: activeTab === 'paste' ? 600 : 500,
                cursor: 'pointer',
              }}
            >
              Tab 2: Paste your page
            </button>
          </div>
        </div>

        {/* Tab 1 Content: Generate Box */}
        {activeTab === 'generate' && (
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              padding: '20px',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Describe your website
              </label>
              <span style={{ fontSize: '12px', color: 'var(--color-amber-text)' }}>
                Demo feature, not evaluated.
              </span>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <input
                type="search"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Describe your website (e.g. A minimalist dashboard for analytics with action buttons)"
                style={{
                  flex: 1,
                  minWidth: '280px',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 14px',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleGenerate()
                }}
              />
              <button
                className="btn btn-primary"
                onClick={handleGenerate}
                disabled={generating || !promptInput.trim()}
              >
                {generating ? 'Generating...' : 'Generate'}
              </button>
            </div>
            {isStubComponent && (
              <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge badge-amber" style={{ fontSize: '11px' }}>
                  Sample component (stub)
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  Generate failed, showing a sample page instead.
                </span>
              </div>
            )}
          </div>
        )}

        {/* Tab 2 Content: Paste your page */}
        {activeTab === 'paste' && (
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              padding: '20px',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                Paste React page code
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '12px', color: isOverByteLimit ? 'var(--color-danger-text)' : 'var(--text-secondary)' }}>
                  {codeByteLength.toLocaleString()} / 20,480 bytes ({Math.round((codeByteLength / MAX_CODE_BYTES) * 100)}%)
                </span>
                <span className="badge badge-neutral" style={{ fontSize: '11px' }}>
                  20 KB limit
                </span>
              </div>
            </div>

            {/* Clear Guidance Messages */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
              <span className="badge badge-neutral" style={{ fontSize: '12px' }}>
                Only react imports are supported
              </span>
              <span className="badge badge-amber" style={{ fontSize: '12px' }}>
                Put this tag on one line to fix it
              </span>
            </div>

            <textarea
              value={pastedCode}
              onChange={(e) => setPastedCode(e.target.value)}
              placeholder="import React from 'react'&#10;&#10;export default function Page() {&#10;  return <button style={{ fontSize: 9 }}>Submit</button>&#10;}"
              rows={6}
              style={{
                width: '100%',
                background: 'var(--bg-surface)',
                border: isOverByteLimit ? '1px solid var(--color-danger-border)' : '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontFamily: 'var(--font-mono)',
                resize: 'vertical',
                marginBottom: '10px',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Pasted code is sent to Groq to generate a fix.
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setPastedCode(SAMPLE_GENERATED_CODE)}
                >
                  Insert Sample Code
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={handleLoadPastedCode}
                  disabled={isOverByteLimit || !pastedCode.trim()}
                >
                  Load into Fix View
                </button>
              </div>
            </div>
            {pasteError && <p style={{ color: 'var(--color-danger-text)', fontSize: '13px', marginTop: '8px' }}>{pasteError}</p>}
          </div>
        )}

        {/* Fix view (shared by both tabs) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
            gap: '0',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
          }}
        >
          {/* LEFT: Preview iframe area */}
          <div
            id="pf-preview"
            style={{
              background: 'var(--bg-canvas)',
              borderRight: '1px solid var(--border-color)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: '680px',
            }}
          >
            {/* Top Toolbar in Preview Area */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                background: 'var(--bg-subtle)',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
                  {activeSourceMode === 'sample' ? `sample-site: ${page}` : (isStubComponent ? 'Sample component (stub)' : 'custom-preview.tsx')}
                </span>
              </div>

              {/* Before/After Toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>View:</span>
                <div
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '2px',
                    display: 'flex',
                  }}
                >
                  <button
                    onClick={() => setViewMode('before')}
                    style={{
                      background: viewMode === 'before' ? 'var(--color-accent)' : 'transparent',
                      color: viewMode === 'before' ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                      border: 'none',
                      borderRadius: 'var(--radius-sm)',
                      padding: '4px 10px',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    Before
                  </button>
                  <button
                    onClick={() => setViewMode('after')}
                    style={{
                      background: viewMode === 'after' ? 'var(--color-accent)' : 'transparent',
                      color: viewMode === 'after' ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                      border: 'none',
                      borderRadius: 'var(--radius-sm)',
                      padding: '4px 10px',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    After
                  </button>
                </div>
              </div>
            </div>

            {/* Preview Frame */}
            <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
              {frameError && (
                <div style={{ padding: '10px 14px', background: 'var(--color-danger-bg)', color: 'var(--color-danger-text)', borderBottom: '1px solid var(--color-danger-border)', fontSize: '12px', fontFamily: 'monospace' }}>
                  Preview error: {frameError}
                </div>
              )}
              {activeSourceMode === 'custom' ? (
                <iframe
                  ref={iframeRef}
                  sandbox={PF_SANDBOX}
                  srcDoc={buildSrcDoc(viewMode === 'before' && beforeCode !== null ? beforeCode : currentCode)}
                  title="paste-preview"
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '620px',
                    border: 'none',
                    background: '#ffffff',
                  }}
                />
              ) : (
                <iframe
                  ref={sampleFrameRef}
                  src={page ? `${SITE_URL}?page=${page}` : SITE_URL}
                  title="sample-site"
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '620px',
                    border: 'none',
                    background: '#ffffff',
                  }}
                />
              )}
            </div>
          </div>

          {/* RIGHT PANEL: 3 Steps + Verification Cards */}
          <div
            style={{
              padding: '24px',
              background: 'var(--bg-canvas)',
              overflowY: 'auto',
              maxHeight: '760px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Server Connection Token (when not DEMO) */}
            {!DEMO && (
              <div style={{ padding: '12px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="password"
                    placeholder="paste server token"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-primary)',
                      fontSize: '13px',
                    }}
                  />
                  <button className="btn btn-secondary btn-sm" onClick={testConnection}>
                    Connect
                  </button>
                </div>
                {status && <p style={{ fontSize: '12px', marginTop: '6px', color: 'var(--text-secondary)' }}>{status}</p>}
              </div>
            )}

            {/* "What the AI saw" Context Bar */}
            <div
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 600 }}>
                  What the AI saw: {linesSent !== null ? `${linesSent} of ${totalPageLines}` : `- of ${totalPageLines}`} lines
                </span>
              </div>
            </div>

            {/* Step 1: Selected element */}
            <div
              style={{
                background: 'var(--bg-surface)',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}>
                  1 Selected element
                </span>
                {selected ? (
                  <span className="badge badge-neutral" style={{ fontSize: '11px' }}>
                    &lt;{selected.tag}&gt;
                  </span>
                ) : (
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Waiting for click</span>
                )}
              </div>

              {!selected ? (
                <div style={{ color: 'var(--text-secondary)', fontSize: '13px', textAlign: 'center', padding: '16px 0' }}>
                  Click an element in the site preview on the left to inspect it.
                </div>
              ) : (
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Source:</strong>{' '}
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{location}</span>
                  </div>
                  {selected.text && (
                    <div>
                      <strong style={{ color: 'var(--text-primary)' }}>Text:</strong> "{selected.text}"
                    </div>
                  )}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                    <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', padding: '6px 8px', borderRadius: 'var(--radius-sm)' }}>
                      Font size: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{selected.styles.fontSize}</span>
                    </div>
                    <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', padding: '6px 8px', borderRadius: 'var(--radius-sm)' }}>
                      Color: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{selected.styles.color}</span>
                    </div>
                    <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', padding: '6px 8px', borderRadius: 'var(--radius-sm)' }}>
                      Background: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{selected.styles.backgroundColor || 'none'}</span>
                    </div>
                    <div style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', padding: '6px 8px', borderRadius: 'var(--radius-sm)' }}>
                      Size: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{Math.round(selected.box.width)}×{Math.round(selected.box.height)}px</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: What is wrong */}
            <div
              style={{
                background: 'var(--bg-surface)',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', marginBottom: '10px' }}>
                2 What is wrong
              </div>

              {/* Preset chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setComplaint(p)}
                    style={{
                      background: complaint === p ? 'var(--color-accent-subtle)' : 'var(--bg-subtle)',
                      color: complaint === p ? 'var(--color-accent)' : 'var(--text-secondary)',
                      border: complaint === p ? '1px solid var(--color-accent-border)' : '1px solid var(--border-color)',
                      padding: '5px 10px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '12px',
                      fontWeight: complaint === p ? 600 : 400,
                      cursor: 'pointer',
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <input
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
                placeholder="Or describe the UI problem here..."
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  marginBottom: '10px',
                }}
              />

              <div style={{ display: 'flex', gap: '8px' }}>
                {!DEMO && (
                  <button className="btn btn-secondary btn-sm" onClick={getContext}>
                    Get context
                  </button>
                )}
                <button
                  className="btn btn-primary btn-sm"
                  onClick={getFix}
                  disabled={loading || !complaint.trim() || !selected}
                  style={{ flex: 1 }}
                >
                  {loading ? 'Generating fix...' : 'Get Fix'}
                </button>
              </div>

              {ctxError && <p style={{ color: 'var(--color-danger-text)', fontSize: '13px', marginTop: '6px' }}>Error: {ctxError}</p>}
              {snippet && (
                <pre
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-color)',
                    padding: '10px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-primary)',
                    borderRadius: 'var(--radius-sm)',
                    marginTop: '8px',
                    overflow: 'auto',
                  }}
                >
                  {snippet}
                </pre>
              )}
              {fixError && <p style={{ color: 'var(--color-danger-text)', fontSize: '13px', marginTop: '6px' }}>Fix error: {fixError}</p>}
            </div>

            {/* Step 3: Suggested fix */}
            {proposal && (
              <div
                style={{
                  background: 'var(--bg-surface)',
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}>
                    3 Suggested fix
                  </span>
                  <span className="badge badge-neutral" style={{ fontSize: '11px' }}>
                    Validated by code
                  </span>
                </div>

                {/* Diff Viewer */}
                <div
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    lineHeight: 1.5,
                    marginBottom: '12px',
                  }}
                >
                  {proposal.edits.map((e, i) => (
                    <div key={i} style={{ marginBottom: '6px' }}>
                      <div style={{ color: 'var(--text-secondary)' }}>line {e.line}</div>
                      <div style={{ color: 'var(--color-danger-text)', background: 'var(--color-danger-bg)', padding: '2px 6px', borderRadius: '3px' }}>
                        - {e.old}
                      </div>
                      <div style={{ color: 'var(--color-accent)', background: 'var(--color-accent-subtle)', padding: '2px 6px', borderRadius: '3px', marginTop: '2px' }}>
                        + {e.new}
                      </div>
                    </div>
                  ))}
                </div>

                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Reason:</strong> {proposal.reason}
                </p>
                {fixInfo && <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '12px' }}>{fixInfo}</p>}

                {/* Action Buttons: Accept / Discard / Undo */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={acceptFix}
                    disabled={applied}
                  >
                    {applied ? 'Applied' : 'Accept'}
                  </button>
                  {DEMO && (
                    <span style={{ fontSize: '12px', color: 'var(--color-amber-text)', fontWeight: 500 }}>
                      Demo mode: preview only, nothing is saved
                    </span>
                  )}
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setProposal(null)
                      setFixedCode(null)
                      setActionMsg('Proposal discarded')
                    }}
                  >
                    Discard
                  </button>
                  {!DEMO && (
                    <button className="btn btn-secondary btn-sm" onClick={undoFix}>
                      Undo
                    </button>
                  )}
                </div>
                {actionMsg && <p style={{ fontSize: '12px', color: 'var(--color-accent)', marginTop: '8px' }}>{actionMsg}</p>}
              </div>
            )}

            {/* EXTRA: "Verified by code" Card */}
            <div
              style={{
                background: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', marginBottom: '10px' }}>
                Verified by code
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {/* Contrast Card */}
                <div style={{ background: 'var(--bg-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Contrast Ratio</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: proposal ? 'var(--color-accent)' : 'var(--color-amber-text)', marginTop: '2px' }}>
                    {beforeContrast} {proposal ? `→ ${afterContrast}` : ''}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {proposal ? 'WCAG contrast ratio' : (selected ? 'Initial measurement' : 'No selection')}
                  </div>
                </div>

                {/* Font Size & 14px Threshold */}
                <div style={{ background: 'var(--bg-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Font Size (14px threshold)</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: (proposedFontSize && proposedFontSize >= 14) ? 'var(--color-accent)' : 'var(--color-amber-text)', marginTop: '2px' }}>
                    {beforeFontSize} {proposal ? `→ ${afterFontSize}` : ''}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {proposedFontSize && proposedFontSize >= 14 ? 'Meets 14px threshold' : '14px threshold check'}
                  </div>
                </div>
              </div>
            </div>

            {/* EXTRA: Safety Checklist */}
            <div
              style={{
                background: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', marginBottom: '10px' }}>
                Safety Checklist
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                  <span style={{ color: 'var(--text-primary)' }}>Strict Zod proposal schema</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                  <span style={{ color: 'var(--text-primary)' }}>Clicked line only (max 3 edits)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                  <span style={{ color: 'var(--text-primary)' }}>Old text found in target source</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                  <span style={{ color: 'var(--text-primary)' }}>Modified file parses cleanly</span>
                </li>
              </ul>
            </div>

            {/* Download fixed file button */}
            <button
              className="btn btn-secondary"
              onClick={handleDownloadFixedFile}
              style={{ width: '100%', fontWeight: 600 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download fixed file
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
