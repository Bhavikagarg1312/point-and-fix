function Company() {
  return (
    <div style={{ marginBottom: 8 }}>
      <h3 style={{ fontSize: 10, color: '#aaaaaa' }}>Company</h3>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>About us</a>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Careers</a>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Press</a>
    </div>
  )
}

function Support() {
  return (
    <div style={{ marginBottom: 8 }}>
      <h3 style={{ fontSize: 10, color: '#aaaaaa' }}>Support</h3>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Help centre</a>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Track order</a>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Contact</a>
    </div>
  )
}

function Legal() {
  return (
    <div style={{ marginBottom: 8 }}>
      <h3 style={{ fontSize: 10, color: '#aaaaaa' }}>Legal</h3>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Privacy</a>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Terms</a>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Refunds</a>
    </div>
  )
}

function Newsletter() {
  return (
    <div style={{ marginBottom: 8 }}>
      <p style={{ fontSize: 9, color: '#cccccc' }}>Get updates in your inbox.</p>
      <button style={{ padding: 1, fontSize: 8 }}>Join</button>
    </div>
  )
}

export default function P08() {
  return (
    <footer style={{ background: 'white', color: 'black', padding: 12 }}>
      <Company />
      <Support />
      <Legal />
      <Newsletter />
      <p style={{ fontSize: 9, color: '#cccccc' }}>2026 Shop. All rights reserved.</p>
    </footer>
  )
}