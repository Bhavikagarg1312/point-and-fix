import React from 'react'

export const Results: React.FC = () => {
  return (
    <div style={{ padding: '48px 0 80px', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '1080px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="badge badge-emerald" style={{ marginBottom: '14px', fontSize: '13px', padding: '6px 14px' }}>
            Empirical Benchmark
          </span>
          <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.02em', marginBottom: '14px' }}>
            Results & Evaluation
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
            Comparing targeted snippet fixing against whole-file regeneration across 114 test cases on Groq.
          </p>
        </div>

        {/* 4 Stat Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          {/* Card 1 */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
              Snippet Pass Rate
            </div>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#6ee7b7', lineHeight: 1, marginBottom: '6px' }}>
              94.7%
            </div>
            <div style={{ fontSize: '13px', color: '#f8fafc', fontWeight: 500 }}>
              54 / 57 test cases passed
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
              Validated by code checks
            </div>
          </div>

          {/* Card 2 */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
              Whole-File Pass Rate
            </div>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#94a3b8', lineHeight: 1, marginBottom: '6px' }}>
              89.5%
            </div>
            <div style={{ fontSize: '13px', color: '#f8fafc', fontWeight: 500 }}>
              51 / 57 test cases passed
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
              Full file rewrite
            </div>
          </div>

          {/* Card 3 */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
              Average Tokens
            </div>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#67e8f9', lineHeight: 1, marginBottom: '6px' }}>
              805
            </div>
            <div style={{ fontSize: '13px', color: '#f8fafc', fontWeight: 500 }}>
              vs 1,101 whole-file
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
              27% fewer tokens
            </div>
          </div>

          {/* Card 4 */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
              Total Evaluation Cost
            </div>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#fcd34d', lineHeight: 1, marginBottom: '6px' }}>
              &lt; $0.03
            </div>
            <div style={{ fontSize: '13px', color: '#f8fafc', fontWeight: 500 }}>
              about 3 cents total cost
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
              105,609 total tokens
            </div>
          </div>
        </div>

        {/* 114-Case Visual Chart */}
        <div
          style={{
            background: '#0d1322',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '32px',
            marginBottom: '40px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
                114-Case Comparative Chart
              </h2>
              <p style={{ fontSize: '14px', color: '#94a3b8' }}>
                57 cases evaluated with Point-and-Fix snippet isolation vs 57 cases with whole-file generation.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '16px', fontSize: '13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#10b981' }} />
                <span style={{ color: '#cbd5e1' }}>Snippet (Point-and-Fix)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#475569' }} />
                <span style={{ color: '#94a3b8' }}>Whole-File</span>
              </div>
            </div>
          </div>

          {/* Bar 1: Pass Rate */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>Pass Rate (Validation Success)</span>
              <span style={{ color: '#6ee7b7', fontWeight: 600 }}>94.7% vs 89.5%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Snippet bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '3px' }}>
                  <span>Snippet: 54 / 57 cases</span>
                  <span style={{ color: '#6ee7b7', fontWeight: 600 }}>94.7%</span>
                </div>
                <div style={{ width: '100%', height: '24px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ width: '94.7%', height: '100%', background: 'linear-gradient(90deg, #10b981 0%, #34d399 100%)', borderRadius: '6px' }} />
                </div>
              </div>
              {/* Whole-file bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '3px' }}>
                  <span>Whole-file: 51 / 57 cases</span>
                  <span style={{ color: '#94a3b8', fontWeight: 600 }}>89.5%</span>
                </div>
                <div style={{ width: '100%', height: '24px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ width: '89.5%', height: '100%', background: '#475569', borderRadius: '6px' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Bar 2: Average Tokens */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>Average Tokens per Fix (Lower is better)</span>
              <span style={{ color: '#67e8f9', fontWeight: 600 }}>805 vs 1,101 tokens (27% fewer)</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Snippet bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '3px' }}>
                  <span>Snippet</span>
                  <span style={{ color: '#67e8f9', fontWeight: 600 }}>805 tokens</span>
                </div>
                <div style={{ width: '100%', height: '24px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ width: '73.1%', height: '100%', background: 'linear-gradient(90deg, #06b6d4 0%, #38bdf8 100%)', borderRadius: '6px' }} />
                </div>
              </div>
              {/* Whole-file bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '3px' }}>
                  <span>Whole-file</span>
                  <span style={{ color: '#94a3b8', fontWeight: 600 }}>1,101 tokens</span>
                </div>
                <div style={{ width: '100%', height: '24px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', background: '#475569', borderRadius: '6px' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Benchmark Summary Table */}
        <div
          style={{
            background: '#0d1322',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '28px',
            marginBottom: '32px',
            overflowX: 'auto',
          }}
        >
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>
            Evaluation Breakdown
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#64748b' }}>
                <th style={{ padding: '12px 16px' }}>Metric</th>
                <th style={{ padding: '12px 16px' }}>Snippet (Point-and-Fix)</th>
                <th style={{ padding: '12px 16px' }}>Whole-File</th>
                <th style={{ padding: '12px 16px' }}>Difference</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '14px 16px', color: '#f8fafc', fontWeight: 500 }}>Pass Rate</td>
                <td style={{ padding: '14px 16px', color: '#6ee7b7', fontWeight: 600 }}>54 / 57 (94.7%)</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>51 / 57 (89.5%)</td>
                <td style={{ padding: '14px 16px', color: '#6ee7b7' }}>+3 cases</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '14px 16px', color: '#f8fafc', fontWeight: 500 }}>Avg Tokens / Run</td>
                <td style={{ padding: '14px 16px', color: '#67e8f9', fontWeight: 600 }}>805</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>1,101</td>
                <td style={{ padding: '14px 16px', color: '#67e8f9' }}>27% fewer tokens</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '14px 16px', color: '#f8fafc', fontWeight: 500 }}>Total Tokens</td>
                <td style={{ padding: '14px 16px', color: '#cbd5e1' }} colSpan={2}>
                  105,609 tokens across all 114 runs
                </td>
                <td style={{ padding: '14px 16px', color: '#a5b4fc' }}>114 runs</td>
              </tr>
              <tr>
                <td style={{ padding: '14px 16px', color: '#f8fafc', fontWeight: 500 }}>Total Cost</td>
                <td style={{ padding: '14px 16px', color: '#fcd34d', fontWeight: 600 }} colSpan={2}>
                  under $0.03 (about 3 cents total cost)
                </td>
                <td style={{ padding: '14px 16px', color: '#fcd34d' }}>Groq API</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Methodology Note */}
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: '12px',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '14px',
          }}
        >
          <div style={{ color: '#f59e0b', fontSize: '18px', marginTop: '2px' }}>ℹ</div>
          <div>
            <div style={{ color: '#fcd34d', fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>
              Methodology & Evaluation Note
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
              Note: 1 run per case, the difference is 3 cases, an indication not proof.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
