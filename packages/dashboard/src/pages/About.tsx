import React from 'react'

export const About: React.FC = () => {
  return (
    <div style={{ padding: '48px 0 80px', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span className="badge badge-indigo" style={{ marginBottom: '14px', fontSize: '13px', padding: '6px 14px' }}>
            B.Tech Final-Year Capstone
          </span>
          <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.02em', marginBottom: '14px' }}>
            About Point-and-Fix
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
            Fixing the last 10% of UI problems in AI-generated React websites through precision element isolation and deterministic code validation.
          </p>
        </div>

        {/* Project Card */}
        <div
          style={{
            background: '#0d1322',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '32px',
            marginBottom: '32px',
          }}
        >
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>
            Author & Project Details
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '24px' }}>
            <div style={{ background: '#090d16', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>Author</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>Bhavika Garg</div>
              <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '2px' }}>B.Tech Final-Year Project</div>
            </div>

            <div style={{ background: '#090d16', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>Repository</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>
                <a
                  href="https://github.com/Bhavikagarg1312/point-and-fix"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#818cf8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>Bhavikagarg1312</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              </div>
              <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '2px' }}>GitHub: Bhavikagarg1312</div>
            </div>
          </div>

          {/* Project Report Link Placeholder */}
          <div
            style={{
              background: '#131b2e',
              borderRadius: '10px',
              padding: '16px 20px',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8fafc' }}>
                Capstone Technical Report
              </div>
              <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                Full experimental methodology, benchmark dataset logs, and validator proofs.
              </div>
            </div>
            <span className="badge badge-indigo" style={{ fontSize: '12px', padding: '6px 12px' }}>
              Report link placeholder (PDF link pending)
            </span>
          </div>
        </div>

        {/* Future Work */}
        <div
          style={{
            background: '#0d1322',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '32px',
          }}
        >
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            Future Work
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.6, marginBottom: '20px' }}>
            Key directions identified for expanding Point-and-Fix beyond the current scope:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1', marginTop: '7px' }} />
              <div>
                <strong style={{ color: '#f8fafc', fontSize: '15px' }}>Multi-File Codebase Traversal:</strong>{' '}
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                  Tracing element styles across external CSS modules, Tailwind utilities, and imported components.
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#06b6d4', marginTop: '7px' }} />
              <div>
                <strong style={{ color: '#f8fafc', fontSize: '15px' }}>Dynamic Collection (.map) Support:</strong>{' '}
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                  Extending validator logic to safely patch repeated template elements generated inside array maps.
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', marginTop: '7px' }} />
              <div>
                <strong style={{ color: '#f8fafc', fontSize: '15px' }}>Component Library Mapping:</strong>{' '}
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                  Supporting common UI frameworks by understanding library-specific style props and theme overrides.
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b', marginTop: '7px' }} />
              <div>
                <strong style={{ color: '#f8fafc', fontSize: '15px' }}>Multi-Turn Iterative Dialogue:</strong>{' '}
                <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                  Enabling back-and-forth conversational refinement on proposed diffs within the same sandbox session.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
