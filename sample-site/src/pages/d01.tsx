function Nav() {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 48px', background: '#ffffff', borderBottom: '1px solid #e5e7eb' }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: '#4f46e5', margin: 0 }}>Taskwise</h2>
      <nav style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <a href="#features" style={{ fontSize: 14, color: '#6b7280', textDecoration: 'none' }}>Features</a>
        <a href="#pricing" style={{ fontSize: 14, color: '#6b7280', textDecoration: 'none' }}>Pricing</a>
        <button style={{ padding: '8px 16px', fontSize: 14, background: '#4f46e5', color: '#ffffff', border: 'none', borderRadius: 6 }}>Sign in</button>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section style={{ padding: '96px 48px', textAlign: 'center', background: '#f9fafb' }}>
      <p style={{ fontSize: 13, color: '#a5b4fc', fontWeight: 600, margin: 0 }}>NEW: Weekly planning assistant</p>
      <h1 style={{ fontSize: 52, fontWeight: 800, color: '#111827', margin: '16px 0' }}>Plan your team's work without the chaos</h1>
      <p style={{ fontSize: 18, color: '#9ca3af', maxWidth: 560, margin: '0 auto 32px' }}>Taskwise brings tasks, deadlines and updates into one simple board your whole team will actually use.</p>
      <button style={{ padding: '14px 28px', fontSize: 16, background: '#4f46e5', color: '#ffffff', border: 'none', borderRadius: 8 }}>Start free trial</button>
      <p style={{ fontSize: 11, color: '#d1d5db', marginTop: 12 }}>No credit card required</p>
    </section>
  )
}

function Features() {
  return (
    <section id="features" style={{ padding: '72px 48px', background: '#ffffff', display: 'flex', gap: 24 }}>
      <div style={{ flex: 1, padding: 24, border: '1px solid #e5e7eb', borderRadius: 12 }}>
        <h3 style={{ fontSize: 18, color: '#111827', margin: 0 }}>Shared boards</h3>
        <p style={{ fontSize: 13, color: '#9ca3af' }}>See every task and who owns it in one place.</p>
      </div>
      <div style={{ flex: 1, padding: 24, border: '1px solid #e5e7eb', borderRadius: 12 }}>
        <h3 style={{ fontSize: 18, color: '#111827', margin: 0 }}>Smart reminders</h3>
        <p style={{ fontSize: 13, color: '#9ca3af' }}>Get nudged before a deadline, not after it.</p>
      </div>
      <div style={{ flex: 1, padding: 24, border: '1px solid #e5e7eb', borderRadius: 12 }}>
        <h3 style={{ fontSize: 18, color: '#111827', margin: 0 }}>Weekly reports</h3>
        <p style={{ fontSize: 13, color: '#9ca3af' }}>A short summary of progress, sent every Monday.</p>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" style={{ padding: '72px 48px', background: '#f9fafb', display: 'flex', gap: 24 }}>
      <div style={{ flex: 1, padding: 24, background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 12 }}>
        <h3 style={{ fontSize: 18, color: '#111827', margin: 0 }}>Starter</h3>
        <p style={{ fontSize: 32, fontWeight: 700, color: '#111827', margin: '8px 0' }}>$0</p>
        <p style={{ fontSize: 13, color: '#9ca3af' }}>Up to 3 members</p>
        <button style={{ padding: '6px 10px', fontSize: 12, background: '#e0e7ff', color: '#818cf8', border: 'none', borderRadius: 6 }}>Get started</button>
      </div>
      <div style={{ flex: 1, padding: 24, background: '#ffffff', border: '2px solid #4f46e5', borderRadius: 12 }}>
        <h3 style={{ fontSize: 18, color: '#111827', margin: 0 }}>Team</h3>
        <p style={{ fontSize: 32, fontWeight: 700, color: '#111827', margin: '8px 0' }}>$12</p>
        <p style={{ fontSize: 13, color: '#9ca3af' }}>Per member, per month</p>
        <button style={{ padding: '6px 10px', fontSize: 12, background: '#4f46e5', color: '#ffffff', border: 'none', borderRadius: 6 }}>Start trial</button>
      </div>
      <div style={{ flex: 1, padding: 24, background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 12 }}>
        <h3 style={{ fontSize: 18, color: '#111827', margin: 0 }}>Business</h3>
        <p style={{ fontSize: 32, fontWeight: 700, color: '#111827', margin: '8px 0' }}>$29</p>
        <p style={{ fontSize: 13, color: '#9ca3af' }}>Per member, per month</p>
        <button style={{ padding: '6px 10px', fontSize: 12, background: '#e0e7ff', color: '#818cf8', border: 'none', borderRadius: 6 }}>Contact sales</button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ padding: '32px 48px', background: '#111827', textAlign: 'center' }}>
      <p style={{ fontSize: 11, color: '#6b7280', margin: 0 }}>© 2026 Taskwise Inc. All rights reserved.</p>
      <a href="#" style={{ fontSize: 11, color: '#6b7280' }}>Privacy policy</a>
    </footer>
  )
}

export default function D01() {
  return (
    <div style={{ background: '#ffffff', color: '#111827', fontFamily: 'system-ui, sans-serif' }}>
      <Nav />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </div>
  )
}