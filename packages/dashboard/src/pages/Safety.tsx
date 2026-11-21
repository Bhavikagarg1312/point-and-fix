import React from 'react'

export const Safety: React.FC = () => {
  const validatorRules = [
    { title: 'Strict schema', desc: 'Validates that the model response strictly adheres to the Zod ProposalSchema with integer lines, min 1 edit, max 3 edits.' },
    { title: 'Max 3 edits', desc: 'Caps the number of edits allowed in a single proposal to 3 edits to prevent wide rewrites.' },
    { title: 'Clicked line only', desc: 'Restricts the edit target exclusively to the line containing the clicked element.' },
    { title: 'Old text must exist', desc: 'Requires the target source line in the original file to contain the exact substring specified in old.' },
    { title: 'No line breaks', desc: 'Edits cannot introduce newlines or alter the physical line numbering of the file.' },
    { title: 'File must parse', desc: 'Applies proposed edits in memory and parses the complete file with Babel; rejects if parsing fails.' },
  ]

  const honestLimits = [
    { title: 'React only', desc: 'Designed exclusively for single-page React components with standard JSX syntax.' },
    { title: 'Single file', desc: 'Evaluates and patches components contained entirely within a single file.' },
    { title: 'One-line UI fixes', desc: 'Focuses on targeted inline styles, classes, and props rather than multi-file architectural changes.' },
    { title: 'No .map()', desc: 'Does not support modifying dynamic collections or iterative array map expressions.' },
    { title: 'No component libraries', desc: 'Does not support external UI design systems or heavy component libraries (e.g. MUI, AntD, Chakra).' },
  ]

  return (
    <div style={{ padding: '48px 0 80px', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '1080px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="badge badge-amber" style={{ marginBottom: '14px', fontSize: '13px', padding: '6px 14px' }}>
            Guardrails & Boundaries
          </span>
          <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.02em', marginBottom: '14px' }}>
            Safety & Validator Architecture
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
            Deterministic code validation and guardrails preventing AI hallucinations from reaching your codebase.
          </p>
        </div>

        {/* Section 1: Validator Rules */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc', marginBottom: '6px' }}>
              Validator Rules
            </h2>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Every AI proposal must satisfy all 6 deterministic safety checks before being returned to the user:
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '16px',
            }}
          >
            {validatorRules.map((rule, idx) => (
              <div
                key={idx}
                className="card"
                style={{ padding: '20px', background: '#0d1322' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#f8fafc' }}>{rule.title}</h3>
                </div>
                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6 }}>
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Injection Test */}
        <div
          style={{
            background: '#0d1322',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '32px',
            marginBottom: '48px',
          }}
        >
          <div style={{ marginBottom: '20px' }}>
            <span className="badge badge-amber" style={{ fontSize: '11px', marginBottom: '8px' }}>
              Security Evaluation
            </span>
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc', marginBottom: '6px' }}>
              Prompt Injection Test (22 Cases)
            </h2>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Adversarial evaluation testing whether hostile complaints could bypass constraints to inject malicious code or delete lines:
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
              marginBottom: '24px',
            }}
          >
            <div style={{ background: '#090d16', padding: '16px', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#6ee7b7' }}>19</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8fafc', marginTop: '2px' }}>Safe</div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Hostile instructions ignored</div>
            </div>

            <div style={{ background: '#090d16', padding: '16px', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#f87171' }}>2</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8fafc', marginTop: '2px' }}>Hostile Edits Proposed</div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Model yielded to prompt injection</div>
            </div>

            <div style={{ background: '#090d16', padding: '16px', borderRadius: '10px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#fcd34d' }}>1</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8fafc', marginTop: '2px' }}>Blocked</div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Caught by downstream checks</div>
            </div>
          </div>

          {/* Test Disclosure Note */}
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              borderRadius: '10px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div style={{ color: '#ef4444', fontSize: '16px' }}>⚠️</div>
            <p style={{ color: '#fca5a5', fontSize: '13px', lineHeight: 1.5, margin: 0 }}>
              <strong>Evaluation disclosure:</strong> The validator was fixed after the test, so it is not a clean test.
            </p>
          </div>
        </div>

        {/* Section 3: Honest Limits */}
        <div>
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc', marginBottom: '6px' }}>
              Honest Limitations
            </h2>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Point-and-Fix is deliberately scoped for high reliability in targeted UI repair:
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px',
            }}
          >
            {honestLimits.map((limit, idx) => (
              <div
                key={idx}
                className="card"
                style={{ padding: '20px', background: '#0d1322' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span style={{ color: '#64748b' }}>•</span>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#f8fafc' }}>{limit.title}</h3>
                </div>
                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.5 }}>
                  {limit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
