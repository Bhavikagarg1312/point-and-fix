import React from 'react'

export const About: React.FC = () => {
  return (
    <div style={{ padding: '60px 0', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <span className="badge badge-indigo" style={{ marginBottom: '16px' }}>
          Project Overview
        </span>
        <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#f8fafc', marginBottom: '16px' }}>
          About Point-and-Fix
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '600px', margin: '0 auto 40px' }}>
          A B.Tech final-year project by <strong>Bhavika Garg</strong>. Fixes the last 10% of UI problems in AI-generated React websites with targeted one-line fixes validated by code (schema, clicked line only, parse check).
        </p>

        <div className="card" style={{ textAlign: 'left', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', color: '#f8fafc', marginBottom: '10px' }}>Author & Links</h3>
          <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '12px' }}>
            Developer: <strong>Bhavika Garg</strong>
          </p>
          <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '12px' }}>
            GitHub:{' '}
            <a
              href="https://github.com/Bhavikagarg1312"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#818cf8', textDecoration: 'underline' }}
            >
              github.com/Bhavikagarg1312
            </a>
          </p>
          <p style={{ fontSize: '14px', color: '#94a3b8' }}>
            Project Report: <span style={{ color: '#64748b' }}>[Report Link Placeholder - PDF Pending]</span>
          </p>
        </div>

        <div className="card" style={{ textAlign: 'left' }}>
          <h3 style={{ fontSize: '18px', color: '#f8fafc', marginBottom: '10px' }}>Future Work</h3>
          <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>
            Expanding to multi-file projects, CSS Modules/Tailwind compilation, dynamic collection lists (.map support), and multi-turn iterative repair.
          </p>
        </div>
      </div>
    </div>
  )
}
