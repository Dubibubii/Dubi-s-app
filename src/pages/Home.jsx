import PageTransition from '../components/PageTransition'
import NavLink from '../components/NavLink'

function Home() {
  return (
    <PageTransition>
      <div className="page-container">
        <header className="page-header">
          <h1 className="page-title">Dubi</h1>
          <p className="page-subtitle">content creator & app developer</p>
        </header>

        <section className="document-section">
          <div className="content-block">
            <p className="content-text">
              Building apps in public. Documenting the journey from zero to $100K
              through vibe coding. Previously ran Clowdy, a marketing agency.
            </p>
          </div>
        </section>

        <section className="document-section">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">16</div>
              <div className="stat-label">days building</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">$1,800</div>
              <div className="stat-label">revenue so far</div>
            </div>
          </div>
        </section>

        <section className="document-section">
          <nav className="nav-menu">
            <NavLink to="/about">About</NavLink>
            <NavLink to="/vibe-coding">Vibe Coding to 100K</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/connect">Connect</NavLink>
          </nav>
        </section>
      </div>
    </PageTransition>
  )
}

export default Home
