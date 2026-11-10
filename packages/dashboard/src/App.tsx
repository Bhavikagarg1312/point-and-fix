import { useEffect, useRef, useState } from 'react'

type Selection = {
  src: string
  tag: string
  text: string
  styles: { fontSize: string; color: string; backgroundColor: string; padding: string }
  box: { x: number; y: number; width: number; height: number }
}

const SITE_ORIGIN = 'http://localhost:5173'
const SERVER_URL = 'http://127.0.0.1:5175'

function App() {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [selected, setSelected] = useState<Selection | null>(null)

  const [token, setToken] = useState('')
  const [status, setStatus] = useState('')
  const [complaint, setComplaint] = useState('')
  const [snippet, setSnippet] = useState('')
  const [ctxError, setCtxError] = useState('')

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

  async function testConnection() {
    setStatus('checking...')
    try {
      const res = await fetch(`${SERVER_URL}/health`, {
        headers: { 'x-pf-token': token.trim() },
      })
      setStatus(res.ok ? 'connected ✅' : `server said: ${res.status}`)
    } catch {
      setStatus('server not reachable ❌')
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
        src={SITE_ORIGIN}
        title="sample-site"
        style={{ flex: 2, border: 'none' }}
      />
      <div style={{ flex: 1, padding: 16, borderLeft: '1px solid #ccc', textAlign: 'left' }}>
        <h2>Point-and-Fix</h2>
                <div style={{ marginBottom: 12 }}>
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
              <button onClick={getContext}>Get context</button>
            </div>
            {ctxError && <p style={{ color: 'crimson' }}>Error: {ctxError}</p>}
            {snippet && (
              <pre style={{ background: '#f4f4f4', padding: 8, fontSize: 12, overflow: 'auto' }}>
                {snippet}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App