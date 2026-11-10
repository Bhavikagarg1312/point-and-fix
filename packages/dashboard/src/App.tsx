import { useEffect, useRef, useState } from 'react'

type Selection = {
  src: string
  tag: string
  text: string
  styles: { fontSize: string; color: string; backgroundColor: string; padding: string }
  box: { x: number; y: number; width: number; height: number }
}

const SITE_ORIGIN = 'http://localhost:5173'

function App() {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [selected, setSelected] = useState<Selection | null>(null)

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
          </div>
        )}
      </div>
    </div>
  )
}

export default App