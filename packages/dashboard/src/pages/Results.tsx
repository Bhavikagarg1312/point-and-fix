import React from 'react'

export const Results: React.FC = () => {
  return (
    <div style={{ padding: '60px 0', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
        <span className="badge badge-emerald" style={{ marginBottom: '16px' }}>
          Empirical Evaluation
        </span>
        <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#f8fafc', marginBottom: '16px' }}>
          Results & Benchmarks
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '640px', margin: '0 auto 40px' }}>
          Benchmarked on 114 test cases comparing targeted snippet fixes against full-file regeneration.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#6ee7b7' }}>94.7%</div>
            <div style={{ fontSize: '15px', color: '#f8fafc', fontWeight: 600, marginTop: '4px' }}>Snippet Pass Rate</div>
            <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>54 / 57 test cases passed</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#67e8f9' }}>89.5%</div>
            <div style={{ fontSize: '15px', color: '#f8fafc', fontWeight: 600, marginTop: '4px' }}>Whole-File Pass Rate</div>
            <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>51 / 57 test cases passed</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#a5b4fc' }}>27%</div>
            <div style={{ fontSize: '15px', color: '#f8fafc', fontWeight: 600, marginTop: '4px' }}>Fewer Tokens</div>
            <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>805 vs 1,101 avg tokens</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#fcd34d' }}>&lt; $0.03</div>
            <div style={{ fontSize: '15px', color: '#f8fafc', fontWeight: 600, marginTop: '4px' }}>Evaluation Cost</div>
            <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>105,609 total tokens on Groq</div>
          </div>
        </div>

        <div style={{ background: '#0e1628', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)', textAlign: 'left' }}>
          <h3 style={{ fontSize: '16px', color: '#f8fafc', marginBottom: '8px' }}>Detailed Chart & Breakdown</h3>
          <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>
            Full interactive chart, token breakdown, and methodology notes will be rendered in the upcoming Results step.
            <em> Note: 1 run per case, the difference is 3 cases, an indication not proof.</em>
          </p>
        </div>
      </div>
    </div>
  )
}
