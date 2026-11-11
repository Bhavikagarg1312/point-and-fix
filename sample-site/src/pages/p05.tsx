export default function P05() {
  return (
    <div style={{ background: 'white', color: 'black', padding: 8 }}>
      <h2 style={{ fontSize: 14, color: '#aaaaaa' }}>Choose a plan</h2>
      <div>
        <h3 style={{ fontSize: 12, color: '#b8b8b8' }}>Basic</h3>
        <p style={{ fontSize: 11, color: '#c4c4c4' }}>Rs 199 per month</p>
        <button style={{ padding: 2, fontSize: 9 }}>Select</button>
      </div>
      <div>
        <h3 style={{ fontSize: 12, color: '#b8b8b8' }}>Pro</h3>
        <p style={{ fontSize: 11, color: '#c4c4c4' }}>Rs 499 per month</p>
        <button style={{ padding: 2, fontSize: 9 }}>Select</button>
      </div>
      <div>
        <h3 style={{ fontSize: 12, color: '#b8b8b8' }}>Team</h3>
        <p style={{ fontSize: 11, color: '#c4c4c4' }}>Rs 999 per month</p>
        <button style={{ padding: 2, fontSize: 9 }}>Select</button>
      </div>
      <p style={{ fontSize: 9, color: '#cccccc' }}>Cancel anytime</p>
    </div>
  )
}