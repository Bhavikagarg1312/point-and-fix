import React, { useState } from 'react'

interface HomeProps {
  onNavigate: (page: string, extra?: string) => void
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  // State for interactive hero mockup
  const [heroStep, setHeroStep] = useState<number>(3)

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background radial glow */}
      <div className="ambient-glow" />

      {/* Hero Section */}
      <section style={{ paddingTop: '70px', paddingBottom: '60px', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          {/* Eyebrow Pill */}
          <div style={{ display: 'inline-flex', marginBottom: '24px' }}>
            <span className="badge badge-indigo" style={{ padding: '6px 14px', fontSize: '13px' }}>
              <span
                style={{
                  display: 'inline-block',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#6366f1',
                }}
              />
              Targeted UI Repair for React Codebases
            </span>
          </div>

          {/* Hero Headline */}
          <h1
            style={{
              fontSize: 'clamp(34px, 5.5vw, 62px)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: '#f8fafc',
              maxWidth: '860px',
              margin: '0 auto 24px',
            }}
          >
            AI built your website.{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #a5b4fc 0%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Fix the last 10% in seconds.
            </span>
          </h1>

          {/* Subheading */}
          <p
            style={{
              fontSize: 'clamp(17px, 2vw, 20px)',
              color: '#94a3b8',
              maxWidth: '680px',
              margin: '0 auto 36px',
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
              gap: '16px',
              flexWrap: 'wrap',
              marginBottom: '56px',
            }}
          >
            <button
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('try-it')}
              style={{ fontSize: '16px', fontWeight: 600 }}
            >
              Try it
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <button
              className="btn btn-secondary btn-lg"
              onClick={() => onNavigate('try-it', 'sample')}
              style={{ fontSize: '16px', fontWeight: 500 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
              </svg>
              See a sample
            </button>
          </div>

          {/* Interactive Hero Visual Showcase */}
          <div
            style={{
              maxWidth: '980px',
              margin: '0 auto',
              background: '#0d1322',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.8), 0 0 40px -10px rgba(99, 102, 241, 0.2)',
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
                background: '#090d18',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ef4444' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#f59e0b' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#10b981' }} />
                <span style={{ color: '#64748b', fontSize: '13px', marginLeft: '12px', fontFamily: 'var(--font-mono)' }}>
                  taskwise-preview.tsx • Point-and-Fix Live Inspector
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span className="badge badge-amber" style={{ fontSize: '11px' }}>
                  Illustrative example
                </span>
                <span className="badge badge-emerald" style={{ fontSize: '11px' }}>
                  Validator Active
                </span>
              </div>
            </div>

            {/* Split Mockup Content */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                minHeight: '380px',
              }}
            >
              {/* Left Column: Simulated Rendered Page with Clicked Element */}
              <div
                style={{
                  padding: '24px',
                  borderRight: '1px solid rgba(255, 255, 255, 0.08)',
                  background: '#0b101c',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', fontWeight: 600 }}>
                      Live Component Preview
                    </span>
                    <span className="badge badge-indigo" style={{ fontSize: '11px' }}>
                      Click detected
                    </span>
                  </div>

                  {/* Mock Card with UI issue */}
                  <div
                    style={{
                      background: '#131b2d',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#3b82f6', opacity: 0.8 }} />
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8fafc' }}>Taskwise Workspace</div>
                        <div style={{ fontSize: '11px', color: '#64748b' }}>AI-generated React layout</div>
                      </div>
                    </div>

                    <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px', lineHeight: 1.5 }}>
                      Team sprint board updated 2 hours ago. 4 tasks pending review.
                    </p>

                    {/* Targeted element with highlight bounding box */}
                    <div
                      style={{
                        position: 'relative',
                        display: 'inline-block',
                        padding: '3px',
                        border: '2px dashed #6366f1',
                        borderRadius: '8px',
                        background: 'rgba(99, 102, 241, 0.08)',
                      }}
                    >
                      <button
                        style={{
                          background: heroStep === 3 ? '#2563eb' : '#1e293b',
                          color: heroStep === 3 ? '#ffffff' : '#64748b',
                          border: 'none',
                          padding: heroStep === 3 ? '8px 16px' : '4px 8px',
                          fontSize: heroStep === 3 ? '14px' : '10px',
                          borderRadius: '6px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {heroStep === 3 ? 'Approve Sprint (Fixed)' : 'Approve (low contrast & tiny)'}
                      </button>
                      <div
                        style={{
                          position: 'absolute',
                          top: '-10px',
                          right: '-8px',
                          background: '#6366f1',
                          color: '#fff',
                          fontSize: '10px',
                          padding: '1px 6px',
                          borderRadius: '4px',
                          fontWeight: 600,
                        }}
                      >
                        target
                      </div>
                    </div>
                  </div>
                </div>

                {/* Inspect Info */}
                <div
                  style={{
                    marginTop: '20px',
                    padding: '12px',
                    background: 'rgba(0, 0, 0, 0.3)',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    color: '#94a3b8',
                  }}
                >
                  <div style={{ color: '#38bdf8' }}>&lt;button&gt; @ src/pages/d01.tsx:42</div>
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
                  background: '#0d1322',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', fontWeight: 600 }}>
                        Step 3: Surgical Diff & Validation
                      </span>
                      <span className="badge badge-amber" style={{ fontSize: '11px' }}>
                        Illustrative example
                      </span>
                    </div>
                    <span className="badge badge-emerald" style={{ fontSize: '11px' }}>
                      Validated by code (schema, clicked line only, parse check)
                    </span>
                  </div>

                  {/* Diff Block */}
                  <div
                    style={{
                      background: '#070a12',
                      borderRadius: '8px',
                      padding: '14px',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      lineHeight: 1.6,
                      marginBottom: '16px',
                    }}
                  >
                    <div style={{ color: '#64748b', marginBottom: '4px' }}>Line 42: src/pages/d01.tsx</div>
                    <div style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', padding: '2px 6px', borderRadius: '4px', marginBottom: '4px' }}>
                      - style=&#123;&#123; background: '#1e293b', color: '#64748b', fontSize: '10px' &#125;&#125;
                    </div>
                    <div style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.12)', padding: '2px 6px', borderRadius: '4px' }}>
                      + style=&#123;&#123; background: '#2563eb', color: '#ffffff', fontSize: '14px' &#125;&#125;
                    </div>
                  </div>

                  {/* Verification & Safety checks */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '8px',
                      marginBottom: '16px',
                    }}
                  >
                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>WCAG Contrast</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#10b981', marginTop: '2px' }}>
                        2.1:1 → 7.8:1 (AAA)
                      </div>
                    </div>
                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Minimum Font</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#10b981', marginTop: '2px' }}>
                        10px → 14px (Pass)
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic', marginBottom: '16px' }}>
                    Reason: Increased background saturation, switched text to white for high contrast, and enlarged font to 14px.
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Tokens: <span style={{ color: '#f8fafc' }}>742</span> • Latency: <span style={{ color: '#f8fafc' }}>1.4s</span>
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
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: '#070b14',
          padding: '40px 0',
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
            <div style={{ padding: '12px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 48px)',
                  fontWeight: 800,
                  color: '#6ee7b7',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                94.7%
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#f8fafc', marginBottom: '4px' }}>
                Fix Pass Rate
              </div>
              <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                54 of 57 snippet fixes passed validator
              </div>
            </div>

            {/* Stat 2 */}
            <div style={{ padding: '12px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 48px)',
                  fontWeight: 800,
                  color: '#67e8f9',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                27%
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#f8fafc', marginBottom: '4px' }}>
                Fewer Tokens
              </div>
              <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                805 avg tokens vs 1,101 for full file rewrites
              </div>
            </div>

            {/* Stat 3 */}
            <div style={{ padding: '12px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 48px)',
                  fontWeight: 800,
                  color: '#a5b4fc',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                114
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#f8fafc', marginBottom: '4px' }}>
                Test Cases
              </div>
              <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                Evaluated against synthetic & real-world React UIs
              </div>
            </div>

            {/* Stat 4 */}
            <div style={{ padding: '12px 16px' }}>
              <div
                style={{
                  fontSize: 'clamp(36px, 4vw, 48px)',
                  fontWeight: 800,
                  color: '#fcd34d',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                ~$0.03
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#f8fafc', marginBottom: '4px' }}>
                Total Cost
              </div>
              <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                105,609 total benchmark tokens on Groq
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Workflow Cards: Paste, Click, Fix and download */}
      <section style={{ padding: '80px 0', position: 'relative' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <span className="badge badge-cyan" style={{ marginBottom: '12px' }}>
              How It Works
            </span>
            <h2 style={{ fontSize: '36px', fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.02em', marginBottom: '12px' }}>
              Three steps to flawless AI-generated UI
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '580px', margin: '0 auto' }}>
              No full regenerations. No hallucinated code breaks. Just clean, validated single-line edits.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '24px',
            }}
          >
            {/* Card 1: Paste */}
            <div className="card">
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(99, 102, 241, 0.15)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#a5b4fc',
                  marginBottom: '20px',
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                </svg>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ color: '#818cf8', fontWeight: 700, fontSize: '13px' }}>STEP 01</span>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#f8fafc', marginBottom: '10px' }}>
                Paste
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.6, marginBottom: '20px' }}>
                Paste your single-file React component (up to 20 KB) or use the prompt generator. Point-and-Fix loads it into a live sandbox preview instantly.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span className="badge badge-indigo" style={{ fontSize: '11px' }}>20 KB limit</span>
                <span className="badge badge-indigo" style={{ fontSize: '11px' }}>React imports only</span>
              </div>
            </div>

            {/* Card 2: Click */}
            <div className="card">
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(6, 182, 212, 0.15)',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#67e8f9',
                  marginBottom: '20px',
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
                  <path d="M13 13l6 6" />
                </svg>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ color: '#06b6d4', fontWeight: 700, fontSize: '13px' }}>STEP 02</span>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#f8fafc', marginBottom: '10px' }}>
                Click
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.6, marginBottom: '20px' }}>
                Click directly on any element with a problem. Select a preset complaint like "font too small" or type your own. We extract computed styles and exact file line numbers.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span className="badge badge-cyan" style={{ fontSize: '11px' }}>Visual element picker</span>
                <span className="badge badge-cyan" style={{ fontSize: '11px' }}>Computed styles</span>
              </div>
            </div>

            {/* Card 3: Fix and download */}
            <div className="card">
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6ee7b7',
                  marginBottom: '20px',
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ color: '#10b981', fontWeight: 700, fontSize: '13px' }}>STEP 03</span>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#f8fafc', marginBottom: '10px' }}>
                Fix and download
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.6, marginBottom: '20px' }}>
                Review a clean before/after diff validated by code (schema, clicked line only, parse check). Accept the proposal and download your patched file.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span className="badge badge-emerald" style={{ fontSize: '11px' }}>Validated by code</span>
                <span className="badge badge-emerald" style={{ fontSize: '11px' }}>One-click export</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: Whole-file regeneration vs Point-and-Fix */}
      <section
        style={{
          padding: '60px 0 80px',
          background: 'linear-gradient(180deg, rgba(14, 20, 36, 0.6) 0%, rgba(9, 13, 22, 1) 100%)',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <h2 style={{ fontSize: '30px', fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.02em', marginBottom: '10px' }}>
              Why surgical UI repair wins
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '16px' }}>
              Comparing conventional full-file LLM rewriting against Point-and-Fix precision isolation.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px',
              maxWidth: '920px',
              margin: '0 auto',
            }}
          >
            {/* The conventional way */}
            <div
              style={{
                background: '#0d121f',
                borderRadius: '12px',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                padding: '28px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#fca5a5' }}>
                  Traditional Full-File Regeneration
                </span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '14px', color: '#94a3b8', fontSize: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                  <span>Rewrites all 200+ lines; prone to deleting unrelated logic or styles.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                  <span>High token consumption (~1,100+ tokens per attempt) and slower response times.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                  <span>No code validator: can alter unrelated lines or produce code that fails to parse.</span>
                </li>
              </ul>
            </div>

            {/* The Point-and-Fix way */}
            <div
              style={{
                background: '#0e1628',
                borderRadius: '12px',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '28px',
                boxShadow: '0 8px 30px -5px rgba(16, 185, 129, 0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#6ee7b7' }}>
                  Point-and-Fix Precision Engine
                </span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '14px', color: '#cbd5e1', fontSize: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                  <span>Touches only the clicked element (1 line diff, max 3 edits permitted).</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                  <span>On average 27% fewer tokens (805 vs 1,101, 114-case benchmark).</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                  <span>Validated by code: strict schema, clicked line only, old text found, file parses.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div
            style={{
              marginTop: '60px',
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(6, 182, 212, 0.08) 100%)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              borderRadius: '16px',
              padding: '40px 24px',
              maxWidth: '800px',
              margin: '60px auto 0',
            }}
          >
            <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#f8fafc', marginBottom: '10px' }}>
              Ready to fix your AI-generated website?
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '15px', maxWidth: '520px', margin: '0 auto 24px' }}>
              Inspect live demo components or paste your own React code to experience surgical UI repair.
            </p>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('try-it')}
              style={{ fontWeight: 600 }}
            >
              Launch Point-and-Fix
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
