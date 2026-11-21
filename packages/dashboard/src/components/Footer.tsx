import React from 'react'

interface FooterProps {
  onNavigate: (page: string) => void
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-subtle)',
        padding: '48px 0 32px',
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '32px',
            marginBottom: '36px',
          }}
        >
          {/* Col 1: Brand & Project Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--color-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-on-accent)',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </svg>
              </div>
              <span style={{ fontWeight: 600, fontSize: '16px', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>Point-and-Fix</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.5, maxWidth: '300px' }}>
              Surgical one-line UI fixes for AI-generated React websites. Validated by code (schema, clicked line only, parse check).
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 600, fontFamily: 'var(--font-serif)', marginBottom: '14px' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', padding: 0 }}>
              {[
                { id: 'home', label: 'Home' },
                { id: 'try-it', label: 'Try it' },
                { id: 'results', label: 'Results & Benchmarks' },
                { id: 'safety', label: 'Safety & Validator' },
                { id: 'about', label: 'About & Future Work' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-secondary)',
                      fontSize: '14px',
                      cursor: 'pointer',
                      padding: 0,
                      textAlign: 'left',
                      transition: 'color 0.15s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Research & Author */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 600, fontFamily: 'var(--font-serif)', marginBottom: '14px' }}>Author & Capstone</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>
              B.Tech Final-Year Project by <strong style={{ color: 'var(--text-primary)' }}>Bhavika Garg</strong>
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Evaluated on 114 test cases with Groq (openai/gpt-oss-20b).
            </p>
            <a
              href="https://github.com/Bhavikagarg1312/point-and-fix"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--color-accent)',
                fontSize: '13px',
              }}
            >
              <span>GitHub: Bhavikagarg1312</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '13px',
            color: 'var(--text-muted)',
          }}
        >
          <div>© {new Date().getFullYear()} Point-and-Fix. Built for reliable web code repair.</div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Single-line diff engine</span>
            <span>•</span>
            <span>Validated by code (schema, clicked line only, parse check)</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
