function Hero() {
  return (
    <section style={{ background: 'white', color: 'black', padding: 12 }}>
      <h1 style={{ fontSize: 26, color: '#dddddd' }}>Summer Sale</h1>
      <p style={{ fontSize: 11, color: '#bbbbbb' }}>Fresh styles at the lowest prices of the year.</p>
      <button style={{ padding: 1, fontSize: 8 }}>Explore</button>
    </section>
  )
}

function Features() {
  return (
    <section style={{ background: 'white', color: 'black', padding: 12 }}>
      <div style={{ marginBottom: 8 }}>
        <h3 style={{ fontSize: 10, color: '#aaaaaa' }}>Fast delivery</h3>
        <p style={{ fontSize: 9, color: '#cccccc' }}>Get your order in two days.</p>
      </div>
      <div style={{ marginBottom: 8 }}>
        <h3 style={{ fontSize: 10, color: '#aaaaaa' }}>Easy returns</h3>
        <p style={{ fontSize: 9, color: '#cccccc' }}>Return within thirty days.</p>
      </div>
      <div style={{ marginBottom: 8 }}>
        <h3 style={{ fontSize: 10, color: '#aaaaaa' }}>Secure payment</h3>
        <p style={{ fontSize: 9, color: '#cccccc' }}>Pay safely with any card.</p>
      </div>
      <a href="#" style={{ fontSize: 10, color: '#bbbbbb' }}>See all features</a>
    </section>
  )
}

export default function P06() {
  return (
    <div style={{ background: 'white', color: 'black' }}>
      <Hero />
      <Features />
      <p style={{ fontSize: 9, color: '#cccccc', padding: 12 }}>Offer valid till stock lasts.</p>
    </div>
  )
}