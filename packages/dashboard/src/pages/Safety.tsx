import React from 'react'

export const Safety: React.FC = () => {
  return (
    <div style={{ padding: '60px 0', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
        <span className="badge badge-amber" style={{ marginBottom: '16px' }}>
          Deterministic Guardrails
        </span>
        <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#f8fafc', marginBottom: '16px' }}>
          Safety & AST Validator
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '640px', margin: '0 auto 40px' }}>
          Strict syntactic and architectural boundaries preventing AI hallucinations and code degradation.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', textAlign: 'left', marginBottom: '40px' }}>
          <div className="card">
            <h3 style={{ fontSize: '16px', color: '#f8fafc', marginBottom: '8px' }}>Validator Rules</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>
              Strict Zod schema, max 3 edits, clicked line only, old text must exist, no line breaks, and file must parse with Babel.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '16px', color: '#f8fafc', marginBottom: '8px' }}>Prompt Injection Defense</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>
              Tested on 22 hostile prompt injection cases: 19 safe, 2 hostile edits proposed, 1 blocked.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '16px', color: '#f8fafc', marginBottom: '8px' }}>Honest Limitations</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>
              React only, single file, one-line UI fixes, no .map(), no external component libraries.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
