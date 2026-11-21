import React, { useEffect, useRef, useState } from 'react'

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

const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173/'
const SITE_ORIGIN = new URL(SITE_URL, window.location.href).origin
const SERVER_URL = import.meta.env.VITE_SERVER_URL ?? 'http://127.0.0.1:5175'
const DEMO = import.meta.env.VITE_DEMO === '1'

export const TryIt: React.FC = () => {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [selected, setSelected] = useState<Selection | null>(null)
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
  const [page, setPage] = useState('d01')

  const PRESETS = [
    'font too small',
    'low contrast',
    'cramped spacing',
    'button too small',
  ]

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
    } catch {
      setCtxError('server not reachable')
    }
  }

  async function getFix() {
    if (!selected || !complaint.trim()) return
    setProposal(null)
    setApplied(false)
    setActionMsg('')
    setFixError('')
    setFixInfo('')
    setLoading(true)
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
        setFixInfo(
          `${data.model ?? 'AI'} | tokens: ${data.usage?.total_tokens ?? '?'} | lines ${data.range?.from ?? '?'}-${data.range?.to ?? '?'}`
        )
      }
    } catch {
      setFixError('server not reachable')
    } finally {
      setLoading(false)
    }
  }

  async function acceptFix() {
    if (!selected || !proposal) return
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

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== SITE_ORIGIN) return
      if (event.source !== frameRef.current?.contentWindow) return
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

  return (
    <div style={{ padding: '24px 0', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '1400px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#f8fafc' }}>
              Interactive Sandbox {DEMO ? '(Demo Mode)' : ''}
            </h2>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Click any element on the preview frame to inspect and propose a surgical one-line fix.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <label style={{ fontSize: '13px', color: '#94a3b8' }}>Sample site:</label>
            <select
              value={page}
              onChange={(e) => {
                setPage(e.target.value)
                setSelected(null)
                setProposal(null)
                setSnippet('')
              }}
              style={{
                background: '#131b2e',
                color: '#f8fafc',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '13px',
              }}
            >
              <option value="d01">d01 (Taskwise)</option>
            </select>
          </div>
        </div>

        {/* Workspace Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr',
            gap: '20px',
            minHeight: '680px',
            background: '#0d1322',
            borderRadius: '14px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            overflow: 'hidden',
          }}
        >
          {/* Left: Preview Frame Container */}
          <div
            id="pf-preview"
            style={{
              position: 'relative',
              background: '#ffffff',
              borderRight: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <iframe
              ref={frameRef}
              src={page ? `${SITE_URL}?page=${page}` : SITE_URL}
              title="sample-site"
              style={{ width: '100%', height: '100%', minHeight: '680px', border: 'none' }}
            />
          </div>

          {/* Right: Point-and-Fix Inspector Panel */}
          <div
            style={{
              padding: '24px',
              background: '#0f1628',
              overflowY: 'auto',
              maxHeight: '750px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {!DEMO && (
              <div style={{ padding: '12px', background: '#131b2e', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="password"
                    placeholder="paste server token"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      background: '#0a0e1a',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '13px',
                    }}
                  />
                  <button className="btn btn-secondary btn-sm" onClick={testConnection}>
                    Connect
                  </button>
                </div>
                {status && <p style={{ fontSize: '12px', marginTop: '6px', color: '#94a3b8' }}>{status}</p>}
              </div>
            )}

            {!selected && (
              <div
                style={{
                  padding: '40px 20px',
                  textAlign: 'center',
                  border: '2px dashed rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: '#94a3b8',
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>🎯</div>
                <h4 style={{ color: '#f8fafc', fontSize: '16px', marginBottom: '6px' }}>No Element Selected</h4>
                <p style={{ fontSize: '13px', maxWidth: '300px', margin: '0 auto' }}>
                  Hover and click any element in the preview frame on the left to inspect its styles and propose a fix.
                </p>
              </div>
            )}

            {selected && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Step 1: Selected Element */}
                <div style={{ background: '#131b2e', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase' }}>
                      Step 1: Selected Element
                    </span>
                    <span className="badge badge-indigo" style={{ fontSize: '11px' }}>
                      &lt;{selected.tag}&gt;
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div>
                      <strong style={{ color: '#f8fafc' }}>Source:</strong>{' '}
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{location}</span>
                    </div>
                    {selected.text && (
                      <div>
                        <strong style={{ color: '#f8fafc' }}>Text:</strong> "{selected.text}"
                      </div>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '6px' }}>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px 8px', borderRadius: '4px' }}>
                        Font: <span style={{ color: '#f8fafc' }}>{selected.styles.fontSize}</span>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px 8px', borderRadius: '4px' }}>
                        Color: <span style={{ color: '#f8fafc' }}>{selected.styles.color}</span>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px 8px', borderRadius: '4px' }}>
                        Bg: <span style={{ color: '#f8fafc' }}>{selected.styles.backgroundColor || 'none'}</span>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '6px 8px', borderRadius: '4px' }}>
                        Size: <span style={{ color: '#f8fafc' }}>{Math.round(selected.box.width)}×{Math.round(selected.box.height)}px</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2: What is wrong */}
                <div style={{ background: '#131b2e', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#06b6d4', textTransform: 'uppercase', marginBottom: '10px' }}>
                    Step 2: What is wrong
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                    {PRESETS.map((p) => (
                      <button
                        key={p}
                        onClick={() => setComplaint(p)}
                        style={{
                          background: complaint === p ? 'rgba(6, 182, 212, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                          color: complaint === p ? '#67e8f9' : '#cbd5e1',
                          border: complaint === p ? '1px solid rgba(6, 182, 212, 0.4)' : '1px solid rgba(255, 255, 255, 0.1)',
                          padding: '5px 10px',
                          borderRadius: '6px',
                          fontSize: '12px',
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
                    placeholder="Describe the UI issue..."
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      background: '#0a0e1a',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      borderRadius: '6px',
                      color: '#fff',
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
                      disabled={loading || !complaint.trim()}
                      style={{ flex: 1 }}
                    >
                      {loading ? 'Generating fix...' : 'Get Fix'}
                    </button>
                  </div>
                </div>

                {ctxError && <p style={{ color: '#ef4444', fontSize: '13px' }}>Error: {ctxError}</p>}
                {snippet && (
                  <pre
                    style={{
                      background: '#070a12',
                      padding: '12px',
                      fontSize: '12px',
                      fontFamily: 'var(--font-mono)',
                      color: '#cbd5e1',
                      borderRadius: '8px',
                      overflow: 'auto',
                    }}
                  >
                    {snippet}
                  </pre>
                )}
                {fixError && <p style={{ color: '#ef4444', fontSize: '13px' }}>Fix error: {fixError}</p>}

                {/* Step 3: Suggested Fix */}
                {proposal && (
                  <div style={{ background: '#131b2e', padding: '16px', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#10b981', textTransform: 'uppercase' }}>
                        Step 3: Suggested Fix
                      </span>
                      <span className="badge badge-emerald" style={{ fontSize: '11px' }}>
                        Validated by code
                      </span>
                    </div>

                    <div
                      style={{
                        background: '#070a12',
                        borderRadius: '6px',
                        padding: '10px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        lineHeight: 1.5,
                        marginBottom: '12px',
                      }}
                    >
                      {proposal.edits.map((e, i) => (
                        <div key={i} style={{ marginBottom: '6px' }}>
                          <div style={{ color: '#64748b' }}>line {e.line}</div>
                          <div style={{ color: '#f87171', background: 'rgba(239, 68, 68, 0.1)', padding: '2px 6px', borderRadius: '3px' }}>
                            - {e.old}
                          </div>
                          <div style={{ color: '#4ade80', background: 'rgba(16, 185, 129, 0.12)', padding: '2px 6px', borderRadius: '3px', marginTop: '2px' }}>
                            + {e.new}
                          </div>
                        </div>
                      ))}
                    </div>

                    <p style={{ fontSize: '13px', color: '#cbd5e1', marginBottom: '8px' }}>
                      <strong>Reason:</strong> {proposal.reason}
                    </p>
                    {fixInfo && <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '12px' }}>{fixInfo}</p>}

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={acceptFix}
                        disabled={applied}
                      >
                        {applied ? 'Applied' : 'Accept'}
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setProposal(null)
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
                    {actionMsg && <p style={{ fontSize: '12px', color: '#38bdf8', marginTop: '8px' }}>{actionMsg}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
