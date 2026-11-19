import { useEffect, useRef, useState } from 'react'

type Selection = {
  src: string
  tag: string
  text: string
  styles: { fontSize: string; color: string; backgroundColor: string; padding: string }
  box: { x: number; y: number; width: number; height: number }
}

const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173/'
const SITE_ORIGIN = new URL(SITE_URL, window.location.href).origin
const SERVER_URL = import.meta.env.VITE_SERVER_URL ?? 'http://127.0.0.1:5175'
const DEMO = import.meta.env.VITE_DEMO === '1'

function App() {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [selected, setSelected] = useState<Selection | null>(null)

  const [token, setToken] = useState('')
  const [status, setStatus] = useState('')
  const [complaint, setComplaint] = useState('')
  const [snippet, setSnippet] = useState('')
  const [ctxError, setCtxError] = useState('')
    type Proposal = {
    edits: { line: number; old: string; new: string }[]
    reason: string
  }
  const [proposal, setProposal] = useState<Proposal | null>(null)
  const [fixError, setFixError] = useState('')
  const [fixInfo, setFixInfo] = useState('')
  const [loading, setLoading] = useState(false)
  const [applied, setApplied] = useState(false)
  const [actionMsg, setActionMsg] = useState('')
  const [page, setPage] = useState(DEMO ? 'd01' : '')

  const PRESETS = [
    'font too small',
    'low contrast',
    'cramped spacing',
    'not mobile friendly',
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
        setFixInfo(`${data.model} | tokens: ${data.usage?.total_tokens ?? '?'} | lines ${data.range.from}-${data.range.to}`)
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
      setStatus(res.ok ? 'connected Ã¢Å“â€¦' : `server said: ${res.status}`)
    } catch {
      setStatus('server not reachable Ã¢ÂÅ’')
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
    <div style={{ display: 'flex', width: '100vw', height: '100vh', fontFamily: 'sans-serif' }}>
      <iframe
        ref={frameRef}
        src={page ? `${SITE_URL}?page=${page}` : SITE_URL}
        title="sample-site"
        style={{ flex: 2, border: 'none' }}
      />
      <div style={{ flex: 1, padding: 16, borderLeft: '1px solid #ccc', textAlign: 'left' }}>
        <h2>Point-and-Fix{DEMO ? ' (demo)' : ''}</h2>{DEMO && <p style={{ fontSize: 12 }}>Demo: Accept does not change any file.</p>}
        <select value={page} onChange={(e) => { setPage(e.target.value); setSelected(null); setProposal(null); setSnippet('') }} style={{ marginBottom: 8 }}>
          {!DEMO && <option value="">original page</option>}
          {(DEMO ? ['d01'] : ['p01', 'p02', 'p03', 'p04', 'p05', 'd01']).map((p) => (<option key={p} value={p}>{p}</option>))}
        </select>
                <div style={{ marginBottom: 12, display: DEMO ? 'none' : 'block' }}>
          <input
            type="password"
            placeholder="paste server token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            style={{ width: '70%', padding: 4 }}
          />
          <button onClick={testConnection} style={{ marginLeft: 6 }}>Connect</button>
          <p>{status}</p>
        </div>
        {!selected && <p>Click an element in the site on the left.</p>}
        {selected && (
          <div>
            <p><b>Source:</b> {location}</p>
            <p><b>Element:</b> &lt;{selected.tag}&gt;</p>
            <p><b>Text:</b> {selected.text}</p>
            <p><b>Font size:</b> {selected.styles.fontSize}</p>
            <p><b>Text color:</b> {selected.styles.color}</p>
            <p><b>Background:</b> {selected.styles.backgroundColor}</p>
            <p><b>Padding:</b> {selected.styles.padding}</p>
            <p><b>Size:</b> {Math.round(selected.box.width)} x {Math.round(selected.box.height)} px</p>
                        <hr />
            <p><b>Complaint:</b></p>
            <div style={{ marginBottom: 8 }}>
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => setComplaint(p)}
                  style={{ marginRight: 6, marginBottom: 6 }}
                >
                  {p}
                </button>
              ))}
            </div>
            <input
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
              placeholder="ya apni complaint likho"
              style={{ width: '90%', padding: 4 }}
            />
            <div style={{ marginTop: 8 }}>
              {!DEMO && <button onClick={getContext}>Get context</button>}
              <button onClick={getFix} disabled={loading} style={{ marginLeft: 8 }}>
                {loading ? 'thinking...' : 'Get fix'}
              </button>
            </div>
                       {ctxError && <p style={{ color: 'crimson' }}>Error: {ctxError}</p>}
            {snippet && (
              <pre style={{ background: '#f4f4f4', padding: 8, fontSize: 12, overflow: 'auto' }}>
                {snippet}
              </pre>
            )}
            {fixError && <p style={{ color: 'crimson' }}>Fix error: {fixError}</p>}
            {proposal && (
              <div style={{ marginTop: 12, padding: 8, border: '1px solid #888' }}>
                <p><b>Suggested fix</b></p>
                {proposal.edits.map((e, i) => (
                  <div key={i} style={{ fontFamily: 'monospace', fontSize: 13 }}>
                    <div>line {e.line}</div>
                    <div style={{ color: 'crimson' }}>- {e.old}</div>
                    <div style={{ color: 'seagreen' }}>+ {e.new}</div>
                  </div>
                ))}
                <p><b>Reason:</b> {proposal.reason}</p>
                                <p style={{ fontSize: 11, opacity: 0.7 }}>{fixInfo}</p>
                <div style={{ marginTop: 8 }}>
                  <button onClick={acceptFix} disabled={applied}>Accept</button>
                  {!DEMO && <button onClick={undoFix} style={{ marginLeft: 8 }}>Undo</button>}
                </div>
                {actionMsg && <p>{actionMsg}</p>}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
export default App