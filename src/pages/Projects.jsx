import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

function Projects() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="page-container">
        <div className="back-link" onClick={() => navigate('/')}>
          &larr; Back
        </div>

        <header className="page-header">
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">things I'm building</p>
        </header>

        <section className="document-section">
          <div className="project-card">
            <h3 className="project-title">Sway</h3>
            <span className="project-status">Coming Soon</span>
            <p className="project-description">
              The next app in the Vibe Coding journey. Currently in development
              and preparing for launch.
            </p>
          </div>

          <div className="project-card">
            <h3 className="project-title">App #1</h3>
            <span className="project-status">Live</span>
            <p className="project-description">
              The first app built during the Vibe Coding series. Already generating
              $1,800 in revenue and growing.
            </p>
          </div>
        </section>

        <section className="document-section">
          <h2 className="section-heading">Past Work</h2>
          <div className="project-card">
            <h3 className="project-title">Clowdy</h3>
            <span className="project-status">Closed</span>
            <p className="project-description">
              A marketing agency I founded and ran. Helped brands build their
              digital presence. No longer active as I've moved to full-time
              content creation and development.
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

export default Projects
