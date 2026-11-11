function Profile() {
  return (
    <section style={{ marginBottom: 12 }}>
      <h2 style={{ fontSize: 13, color: '#bbbbbb' }}>Profile</h2>
      <p style={{ fontSize: 10, color: '#cccccc' }}>Name</p>
      <input style={{ padding: 1, fontSize: 9 }} placeholder="Your name" />
      <p style={{ fontSize: 10, color: '#cccccc' }}>Phone</p>
      <input style={{ padding: 1, fontSize: 9 }} placeholder="Phone number" />
      <button style={{ padding: 1, fontSize: 8 }}>Save profile</button>
    </section>
  )
}

function Address() {
  return (
    <section style={{ marginBottom: 12 }}>
      <h2 style={{ fontSize: 13, color: '#bbbbbb' }}>Address</h2>
      <p style={{ fontSize: 10, color: '#cccccc' }}>Street</p>
      <input style={{ padding: 1, fontSize: 9 }} placeholder="Street" />
      <p style={{ fontSize: 10, color: '#cccccc' }}>City</p>
      <input style={{ padding: 1, fontSize: 9 }} placeholder="City" />
      <button style={{ padding: 1, fontSize: 8 }}>Save address</button>
    </section>
  )
}

function Help() {
  return (
    <section style={{ marginBottom: 12 }}>
      <h3 style={{ fontSize: 10, color: '#aaaaaa' }}>Need help?</h3>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Contact support</a>
      <p style={{ fontSize: 9, color: '#cccccc' }}>We reply within one day.</p>
    </section>
  )
}

export default function P10() {
  return (
    <div style={{ background: 'white', color: 'black', padding: 12 }}>
      <Profile />
      <Address />
      <Help />
      <p style={{ fontSize: 9, color: '#cccccc' }}>Changes are saved to your account.</p>
    </div>
  )
}