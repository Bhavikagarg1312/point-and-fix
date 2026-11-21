import { useEffect, useState } from 'react'
import './styles/theme.css'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { TryIt } from './pages/TryIt'
import { Results } from './pages/Results'
import { Safety } from './pages/Safety'
import { About } from './pages/About'

function getInitialPage(): string {
  const hash = window.location.hash.replace('#/', '').replace('#', '').trim()
  if (['try-it', 'results', 'safety', 'about'].includes(hash)) {
    return hash
  }
  return 'home'
}

function App() {
  const [currentPage, setCurrentPage] = useState<string>(getInitialPage)

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getInitialPage())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleNavigate = (page: string) => {
    window.location.hash = page === 'home' ? '#/' : `#/${page}`
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main style={{ flex: 1 }}>
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'try-it' && <TryIt />}
        {currentPage === 'results' && <Results />}
        {currentPage === 'safety' && <Safety />}
        {currentPage === 'about' && <About />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
