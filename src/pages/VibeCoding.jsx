import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

function VibeCoding() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="page-container">
        <div className="back-link" onClick={() => navigate('/')}>
          &larr; Back
        </div>

        <header className="page-header">
          <h1 className="page-title">Vibe Coding to 100K</h1>
          <p className="page-subtitle">building apps in public until I hit $100,000</p>
        </header>

        <section className="document-section">
          <h2 className="section-heading">The Challenge</h2>
          <div className="content-block">
            <p className="content-text">
              A daily YouTube series documenting my journey building apps from scratch
              and growing them to $100,000 in revenue. No venture capital, no team,
              just vibes and code.
            </p>
          </div>
        </section>

        <section className="document-section">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">Day 16</div>
              <div className="stat-label">current progress</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">$1,800</div>
              <div className="stat-label">revenue earned</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">$100K</div>
              <div className="stat-label">target goal</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">1.8%</div>
              <div className="stat-label">progress to goal</div>
            </div>
          </div>
        </section>

        <section className="document-section">
          <h2 className="section-heading">The Philosophy</h2>
          <ul className="content-list">
            <li>Ship fast, iterate faster</li>
            <li>Build what people want, not what sounds cool</li>
            <li>Document everything, good and bad</li>
            <li>Embrace the chaos of indie development</li>
          </ul>
        </section>

        <section className="document-section">
          <h2 className="section-heading">Watch the Series</h2>
          <div className="content-block">
            <p className="content-text">
              Follow along on YouTube where I upload daily updates on what I'm building,
              the challenges I face, and the lessons I learn.
            </p>
          </div>
          <div style={{ marginTop: '16px' }}>
            <a
              href="https://www.youtube.com/@Dubibubii"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              Watch on YouTube
            </a>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

export default VibeCoding
