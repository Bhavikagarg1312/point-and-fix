export default function P07() {
  return (
    <div style={{ background: 'white', color: 'black', padding: 12 }}>
      <h2 style={{ fontSize: 13, color: '#bbbbbb' }}>Sign in</h2>
      <p style={{ fontSize: 10, color: '#cccccc' }}>Email</p>
      <input style={{ padding: 1, fontSize: 9 }} placeholder="you@example.com" />
      <p style={{ fontSize: 10, color: '#cccccc' }}>Password</p>
      <input type="password" style={{ padding: 1, fontSize: 9 }} />
      <button style={{ padding: 1, fontSize: 8 }}>Log in</button>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>Forgot password?</a>
    </div>
  )
}