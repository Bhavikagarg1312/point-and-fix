import P01 from './pages/p01'
import P06 from './pages/p06'
import P07 from './pages/p07'
import P08 from './pages/p08'
import P09 from './pages/p09'
import P10 from './pages/p10'
import P11 from './pages/p11'
import P12 from './pages/p12'
import P13 from './pages/p13'
import P02 from './pages/p02'
import P03 from './pages/p03'
import P04 from './pages/p04'
import P05 from './pages/p05'
import D01 from './pages/d01'

function App() {
  const page = new URLSearchParams(window.location.search).get('page')
  if (page === 'p01') return <P01 />
  if (page === 'p06') return <P06 />
  if (page === 'p07') return <P07 />
  if (page === 'p08') return <P08 />
  if (page === 'p09') return <P09 />
  if (page === 'p10') return <P10 />
  if (page === 'p11') return <P11 />
  if (page === 'p12') return <P12 />
  if (page === 'p13') return <P13 />
  if (page === 'p02') return <P02 />
  if (page === 'p03') return <P03 />
  if (page === 'p04') return <P04 />
  if (page === 'p05') return <P05 />
  if (page === 'd01') return <D01 />
  return (
    <div style={{ background: 'white', color: 'black', minHeight: '100vh', padding: 8 }}>
      <h1>My Ugly Shop</h1>
      <p style={{ fontSize: 10, color: '#cccccc' }}>
        Free delivery on all orders above 500 rupees.
      </p>
      <button style={{ padding: 2, fontSize: 9 }}>Buy now</button>
    </div>
  )
}

export default App