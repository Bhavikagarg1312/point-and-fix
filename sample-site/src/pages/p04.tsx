function Navbar() {
  return (
    <nav style={{ background: 'white', padding: 8 }}>
      <a href="#home" style={{ fontSize: 10, color: '#bbbbbb', marginRight: 8 }}>Home</a>
      <a href="#shop" style={{ fontSize: 10, color: '#bbbbbb', marginRight: 8 }}>Shop</a>
      <a href="#about" style={{ fontSize: 10, color: '#bbbbbb', marginRight: 8 }}>About</a>
      <a href="#contact" style={{ fontSize: 10, color: '#bbbbbb', marginRight: 8 }}>Contact</a>
      <button style={{ padding: 1, fontSize: 9 }}>Login</button>
    </nav>
  )
}

function Hero() {
  return (
    <section style={{ background: 'white', padding: 16 }}>
      <h1 style={{ fontSize: 15, color: '#c8c8c8' }}>Welcome to Desi Mart</h1>
      <p style={{ fontSize: 11, color: '#d0d0d0' }}>
        Fresh groceries delivered to your door in 30 minutes.
      </p>
      <button style={{ padding: 2, fontSize: 9 }}>Get started</button>
    </section>
  )
}

export default function P04() {
  return (
    <div style={{ background: 'white', color: 'black', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <p style={{ fontSize: 9, color: '#cccccc', padding: 8 }}>
        Prices include GST. Delivery charges may apply.
      </p>
    </div>
  )
}