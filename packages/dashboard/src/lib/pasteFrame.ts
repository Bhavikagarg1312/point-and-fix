// Sandboxed preview for "Paste your page" and "Generate".
//
// How it stays safe:
//  - The user's code runs ONLY inside an <iframe sandbox="allow-scripts"> (no allow-same-origin),
//    so it gets an opaque origin: no access to this site's cookies, storage or DOM.
//  - A CSP inside the iframe blocks every network call from that code (connect-src falls back to 'none').
//  - Scripts may only load from unpkg.com (pinned React + Babel versions).
//  - The parent accepts messages only from that iframe's own window (see readFrameMessage).
//  - Nothing here talks to our server. The server never runs this code.

export const PF_SANDBOX = 'allow-scripts'
export const MAX_CODE_BYTES = 20480
export const PASTED_FILE = 'pasted.tsx'

const REACT_URL = 'https://unpkg.com/react@18.3.1/umd/react.development.js'
const REACT_DOM_URL = 'https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js'
const BABEL_URL = 'https://unpkg.com/@babel/standalone@7.26.4/babel.min.js'

const CSP =
  "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' https://unpkg.com; " +
  "style-src 'unsafe-inline'; img-src data:; font-src data:"

// Runs inside the iframe. Plain JS string (no backticks, no dollar-brace) so it can be syntax-checked.
const RUNNER = String.raw`
(function () {
  var parentWin = window.parent;
  function post(m) { try { parentWin.postMessage(m, '*'); } catch (e) {} }
  function showError(msg) {
    var root = document.getElementById('root');
    root.innerHTML = '';
    var box = document.createElement('pre');
    box.style.cssText = 'color:#b91c1c;background:#fef2f2;padding:12px;margin:12px;border-radius:8px;font:12px/1.5 monospace;white-space:pre-wrap';
    box.textContent = msg;
    root.appendChild(box);
    post({ source: 'pf-frame', type: 'error', message: String(msg).slice(0, 300) });
  }
  window.addEventListener('error', function (e) { showError(e.message || 'Script error'); });

  try {
    if (!window.Babel || !window.React || !window.ReactDOM) {
      throw new Error('Could not load React / Babel. Check your internet connection.');
    }
    var code = JSON.parse(document.getElementById('pf-code').textContent);

    // Same idea as the Vite plugin: put data-src="file:line:col" on every plain HTML element.
    function addSrc(api) {
      var t = api.types;
      return {
        visitor: {
          JSXOpeningElement: function (path) {
            var n = path.node;
            if (!n.loc || !t.isJSXIdentifier(n.name) || !/^[a-z]/.test(n.name.name)) return;
            for (var i = 0; i < n.attributes.length; i++) {
              var a = n.attributes[i];
              if (a.type === 'JSXAttribute' && a.name && a.name.name === 'data-src') return;
            }
            var value = 'pasted.tsx:' + n.loc.start.line + ':' + n.loc.start.column;
            n.attributes.push(t.jsxAttribute(t.jsxIdentifier('data-src'), t.stringLiteral(value)));
          }
        }
      };
    }

    var out = window.Babel.transform(code, {
      filename: 'pasted.tsx',
      sourceType: 'module',
      presets: [['typescript', { isTSX: true, allExtensions: true }], 'react'],
      plugins: [addSrc, 'transform-modules-commonjs']
    }).code;

    var mod = { exports: {} };
    var fakeRequire = function (name) {
      if (name === 'react') return window.React;
      throw new Error('Only react imports are supported');
    };
    new Function('require', 'exports', 'module', out)(fakeRequire, mod.exports, mod);

    var App = mod.exports.default;
    if (typeof App !== 'function') throw new Error('export default must be a React component');
    window.ReactDOM.createRoot(document.getElementById('root')).render(window.React.createElement(App));
    post({ source: 'pf-frame', type: 'ready' });
  } catch (err) {
    showError(err && err.message ? err.message : String(err));
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-src]') : null;
    if (!el) return;
    ev.preventDefault();
    ev.stopPropagation();
    var cs = window.getComputedStyle(el);
    var r = el.getBoundingClientRect();
    post({
      source: 'pf-frame',
      type: 'select',
      src: el.getAttribute('data-src'),
      tag: el.tagName.toLowerCase(),
      text: (el.textContent || '').trim().slice(0, 80),
      styles: {
        fontSize: cs.fontSize,
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        padding: cs.padding,
        width: Math.round(r.width),
        height: Math.round(r.height)
      }
    });
  }, true);
})();
`

const PAGE_CSS = '[data-src]:hover{outline:2px solid #22d3ee;outline-offset:1px;cursor:crosshair}body{margin:0}'

// Build the srcdoc string for the iframe. The code is embedded as escaped JSON, never as raw HTML.
export function buildSrcDoc(code: string): string {
  const payload = JSON.stringify(code)
    .replace(/</g, '\\u003c')
    .replace(new RegExp(String.fromCharCode(0x2028), 'g'), '\\u2028')
    .replace(new RegExp(String.fromCharCode(0x2029), 'g'), '\\u2029')

  return (
    '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta http-equiv="Content-Security-Policy" content="' + CSP + '">' +
    '<style>' + PAGE_CSS + '</style></head><body>' +
    '<div id="root"></div>' +
    '<script id="pf-code" type="application/json">' + payload + '</script>' +
    '<script src="' + REACT_URL + '"></script>' +
    '<script src="' + REACT_DOM_URL + '"></script>' +
    '<script src="' + BABEL_URL + '"></script>' +
    '<script>' + RUNNER + '</script>' +
    '</body></html>'
  )
}

export type FrameSelect = {
  type: 'select'
  src: string
  tag: string
  text: string
  styles: {
    fontSize: string
    color: string
    backgroundColor: string
    padding: string
    width: number
    height: number
  }
}
export type FrameMessage = FrameSelect | { type: 'ready' } | { type: 'error'; message: string }

// Use inside window.addEventListener('message', ...). Returns null for anything that is not
// a well-formed message from OUR iframe.
export function readFrameMessage(ev: MessageEvent, frame: HTMLIFrameElement | null): FrameMessage | null {
  if (!frame || ev.source !== frame.contentWindow) return null
  const d = ev.data
  if (!d || typeof d !== 'object' || d.source !== 'pf-frame') return null

  if (d.type === 'ready') return { type: 'ready' }
  if (d.type === 'error') return { type: 'error', message: String(d.message ?? '').slice(0, 300) }
  if (d.type === 'select') {
    if (typeof d.src !== 'string' || !d.src.startsWith(PASTED_FILE + ':')) return null
    if (typeof d.tag !== 'string' || !/^[a-z][a-z0-9]{0,19}$/.test(d.tag)) return null
    const s = d.styles ?? {}
    return {
      type: 'select',
      src: d.src.slice(0, 60),
      tag: d.tag,
      text: String(d.text ?? '').slice(0, 80),
      styles: {
        fontSize: String(s.fontSize ?? '').slice(0, 20),
        color: String(s.color ?? '').slice(0, 40),
        backgroundColor: String(s.backgroundColor ?? '').slice(0, 40),
        padding: String(s.padding ?? '').slice(0, 40),
        width: Number(s.width) || 0,
        height: Number(s.height) || 0,
      },
    }
  }
  return null
}

// Friendly browser-side check before sending. The server repeats every check, so this is only for speed.
// Returns an error message, or null when the code looks fine.
export function precheckCode(code: string): string | null {
  if (code.trim() === '') return 'Paste some code first'
  if (new TextEncoder().encode(code).length > MAX_CODE_BYTES) return 'Code is over the 20 KB limit'

  const importRe = /^\s*import\s+(?:type\s+)?(?:[\w*{}\s,$]+?\s+from\s+)?['"]([^'"]+)['"]/gm
  let m: RegExpExecArray | null
  while ((m = importRe.exec(code)) !== null) {
    if (m[1] !== 'react') return 'Only react imports are supported'
  }

  const defaults = code.match(/^\s*export\s+default\b/gm)
  if (!defaults || defaults.length !== 1) return 'Exactly one export default component is needed'
  return null
}

// Save text as a file in the user's browser (used for "Download fixed file").
export function downloadText(filename: string, text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}