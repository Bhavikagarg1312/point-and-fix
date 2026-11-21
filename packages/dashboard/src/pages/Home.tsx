import React, { useState } from 'react'

interface HomeProps {
  onNavigate: (page: string, extra?: string) => void
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  // State for interactive hero mockup
  const [heroStep, setHeroStep] = useState<number>(3)

  return (
    <div style={{ position: 'relative' }}>
      {/* Hero Section */}
      <section style={{ paddingTop: '64px', paddingBottom: '56px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          {/* Hero Headline */}
          <h1
            style={{
              fontSize: 'clamp(36px, 5.5vw, 64px)',
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-serif)',
              maxWidth: '820px',
              margin: '0 auto 20px',
            }}
          >
            AI built your website. Fix the last 10% in seconds.
          </h1>

          {/* Subheading */}
          <p
            style={{
              fontSize: 'clamp(17px, 2vw, 19px)',
              color: 'var(--text-secondary)',
              maxWidth: '640px',
              margin: '0 auto 32px',
              lineHeight: 1.6,
            }}
          >
            AI built your website, but small UI problems remain: font too small, low contrast, cramped spacing.
            Click an element, describe the problem, and get a one-line fix validated by code (schema, clicked line only, parse check).
          </p>

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '48px',
            }}
          >
            <button
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('try-it')}
            >
              Try it
            </button>
            <button
              className="btn btn-secondary btn-lg"
              onClick={() => onNavigate('try-it', 'sample')}
            >
              See a sample
            </button>
          </div>

          {/* Interactive Hero Visual Showcase */}
          <div
            style={{
              maxWidth: '960px',
              margin: '0 auto',
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              overflow: 'hidden',
              textAlign: 'left',
            }}
          >
            {/* Window title bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 18px',
                background: 'var(--bg-subtle)',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
                  taskwise-preview.tsx • Point-and-Fix Inspector
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span className="badge badge-amber" style={{ fontSize: '11px' }}>
                  Illustrative example
                </span>
              </div>
            </div>

            {/* Split Mockup Content */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                minHeight: '340px',
              }}
            >
              {/* Left Column: Simulated Rendered Page with Clicked Element */}
              <div
                style={{
                  padding: '24px',
                  borderRight: '1px solid var(--border-color)',
                  background: 'var(--bg-canvas)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', fontWeight: 600 }}>
                      Live Component Preview
                    </span>
                  </div>

                  {/* Mock Card with UI issue */}
                  <div
                    style={{
                      background: 'var(--bg-surface)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '20px',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: 'var(--color-accent)' }} />
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Taskwise Workspace</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>AI-generated React layout</div>
                      </div>
                    </div>

                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                      Team sprint board updated 2 hours ago. 4 tasks pending review.
                    </p>

                    {/* Targeted element with highlight bounding box */}
                    <div
                      style={{
                        position: 'relative',
                        display: 'inline-block',
                        padding: '2px',
                        border: '1px dashed var(--color-accent)',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      <button
                        style={{
                          background: heroStep === 3 ? 'var(--color-accent)' : 'var(--border-color)',
                          color: heroStep === 3 ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                          border: 'none',
                          padding: heroStep === 3 ? '8px 16px' : '4px 8px',
                          fontSize: heroStep === 3 ? '14px' : '10px',
                          borderRadius: 'var(--radius-sm)',
                          fontWeight: 500,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {heroStep === 3 ? 'Approve Sprint (Fixed)' : 'Approve (low contrast & tiny)'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Inspect Info */}
                <div
                  style={{
                    marginTop: '16px',
                    padding: '10px 12px',
                    background: 'var(--bg-surface)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ color: 'var(--color-accent)', fontWeight: 600 }}>&lt;button&gt; @ src/pages/d01.tsx:42</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                    <span>Initial contrast: 2.1:1 (FAIL)</span>
                    <span>Font size: 10px</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Point-and-Fix Diff & Validation Card */}
              <div
                style={{
                  padding: '24px',
                  background: 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', fontWeight: 600 }}>
                        Step 3: Surgical Diff & Validation
                      </span>
                      <span className="badge badge-amber" style={{ fontSize: '11px' }}>
                        Illustrative example
                      </span>
                    </div>
                  </div>

                  {/* Diff Block */}
                  <div
                    style={{
                      background: 'var(--bg-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '12px',
                      border: '1px solid var(--border-color)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      lineHeight: 1.6,
                      marginBottom: '16px',
                    }}
                  >
                    <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Line 42: src/pages/d01.tsx</div>
                    <div style={{ color: 'var(--color-danger-text)', background: 'var(--color-danger-bg)', padding: '2px 6px', borderRadius: '4px', marginBottom: '4px' }}>
                      - style=&#123;&#123; background: '#E5E2DA', color: '#78716C', fontSize: '10px' &#125;&#125;
                    </div>
                    <div style={{ color: 'var(--color-accent)', background: 'var(--color-accent-subtle)', padding: '2px 6px', borderRadius: '4px' }}>
                      + style=&#123;&#123; background: '#166534', color: '#FFFFFF', fontSize: '14px' &#125;&#125;
                    </div>
                  </div>

                  {/* Verification & Safety checks */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '8px',
                      marginBottom: '14px',
                    }}
                  >
                    <div style={{ background: 'var(--bg-canvas)', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>WCAG Contrast</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-accent)', marginTop: '2px' }}>
                        2.1:1 → 7.8:1 (AAA)
                      </div>
                    </div>
                    <div style={{ background: 'var(--bg-canvas)', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Minimum Font</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-accent)', marginTop: '2px' }}>
                        10px → 14px (Pass)
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '16px' }}>
                    Reason: Increased background saturation, switched text to white for high contrast, and enlarged font to 14px.
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Tokens: <span style={{ color: 'var(--text-primary)' }}>742</span> • Latency: <span style={{ color: 'var(--text-primary)' }}>1.4s</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setHeroStep(heroStep === 3 ? 1 : 3)}
                    >
                      {heroStep === 3 ? 'Show Before' : 'Show After'}
                    </button>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => onNavigate('try-it')}
                    >
                      Try Live
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar Section */}
      <section
        style={{
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-subtle)',
          padding: '36px 0',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '24px',
              textAlign: 'center',
            }}
          >
            {/* Stat 1 */}
            <div style={{ padding: '8px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 44px)',
                  fontWeight: 500,
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                94.7%
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                Fix Pass Rate
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                54 of 57 snippet fixes passed validator
              </div>
            </div>

            {/* Stat 2 */}
            <div style={{ padding: '8px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 44px)',
                  fontWeight: 500,
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                27%
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                Fewer Tokens
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                805 avg tokens vs 1,101 for full file rewrites
              </div>
            </div>

            {/* Stat 3 */}
            <div style={{ padding: '8px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 44px)',
                  fontWeight: 500,
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                114
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                Test Cases
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Evaluated against synthetic & real-world React UIs
              </div>
            </div>

            {/* Stat 4 */}
            <div style={{ padding: '8px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 44px)',
                  fontWeight: 500,
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                ~$0.03
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                Total Cost
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                105,609 total benchmark tokens on Groq
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Workflow Cards: Paste, Click, Fix and download */}
      <section style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 500, fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Three steps to clean UI repair
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '560px', margin: '0 auto' }}>
              No full regenerations. No hallucinated code breaks. Just clean, validated single-line edits.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px',
            }}
          >
            {/* Card 1: Paste */}
            <div className="card">
              <div style={{ color: 'var(--color-accent)', fontWeight: 600, fontSize: '13px', marginBottom: '8px' }}>
                01
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 500, fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '8px' }}>
                Paste
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
                Paste your single-file React component (up to 20 KB) or use the prompt generator. Point-and-Fix loads it into a live sandbox preview instantly.
              </p>
            </div>

            {/* Card 2: Click */}
            <div className="card">
              <div style={{ color: 'var(--color-accent)', fontWeight: 600, fontSize: '13px', marginBottom: '8px' }}>
                02
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 500, fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '8px' }}>
                Click
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
                Click directly on any element with a problem. Select a preset complaint like "font too small" or type your own. We extract computed styles and exact file line numbers.
              </p>
            </div>

            {/* Card 3: Fix and download */}
            <div className="card">
              <div style={{ color: 'var(--color-accent)', fontWeight: 600, fontSize: '13px', marginBottom: '8px' }}>
                03
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 500, fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '8px' }}>
                Fix and download
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
                Review a clean before/after diff validated by code (schema, clicked line only, parse check). Accept the proposal and download your patched file.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: Whole-file regeneration vs Point-and-Fix */}
      <section
        style={{
          padding: '56px 0 64px',
          background: 'var(--bg-subtle)',
          borderTop: '1px solid var(--border-color)',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 500, fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Why surgical UI repair wins
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
              Comparing conventional full-file LLM rewriting against Point-and-Fix precision isolation.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '20px',
              maxWidth: '920px',
              margin: '0 auto',
            }}
          >
            {/* The conventional way */}
            <div
              style={{
                background: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                padding: '24px',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '14px' }}>
                Traditional Full-File Regeneration
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: 'var(--color-danger-text)', fontWeight: 'bold' }}>✕</span>
                  <span>Rewrites all 200+ lines; prone to deleting unrelated logic or styles.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: 'var(--color-danger-text)', fontWeight: 'bold' }}>✕</span>
                  <span>High token consumption (~1,100+ tokens per attempt) and slower response times.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: 'var(--color-danger-text)', fontWeight: 'bold' }}>✕</span>
                  <span>No code validator: can alter unrelated lines or produce code that fails to parse.</span>
                </li>
              </ul>
            </div>

            {/* The Point-and-Fix way */}
            <div
              style={{
                background: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-accent)',
                padding: '24px',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-accent)', marginBottom: '14px' }}>
                Point-and-Fix Precision Engine
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-primary)', fontSize: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                  <span>Touches only the clicked element (1 line diff, max 3 edits permitted).</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                  <span>On average 27% fewer tokens (805 vs 1,101, 114-case benchmark).</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: 'var(--color-accent)', fontWeight: 'bold' }}>✓</span>
                  <span>Validated by code: strict schema, clicked line only, old text found, file parses.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div
            style={{
              marginTop: '48px',
              textAlign: 'center',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '36px 24px',
              maxWidth: '760px',
              margin: '48px auto 0',
            }}
          >
            <h3 style={{ fontSize: '24px', fontWeight: 500, fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Ready to fix your AI-generated website?
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '500px', margin: '0 auto 20px' }}>
              Inspect live demo components or paste your own React code to experience surgical UI repair.
            </p>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('try-it')}
            >
              Launch Point-and-Fix
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
