import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

function About() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="page-container">
        <div className="back-link" onClick={() => navigate('/')}>
          &larr; Back
        </div>

        <header className="page-header">
          <h1 className="page-title">About</h1>
        </header>

        <section className="document-section">
          <h2 className="section-heading">Who I Am</h2>
          <div className="content-block">
            <p className="content-text">
              I'm Dubi, a content creator and app developer based on the internet.
              I build things, document the process, and share what I learn along the way.
            </p>
          </div>
        </section>

        <section className="document-section">
          <h2 className="section-heading">Background</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">Previously</div>
              <div className="timeline-content">
                Founded and ran Clowdy, a marketing agency. Helped brands grow
                their digital presence and build authentic connections with their audiences.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">Now</div>
              <div className="timeline-content">
                Full-time content creation and app development. Building products
                in public through the "Vibe Coding to 100K" series on YouTube.
              </div>
            </div>
          </div>
        </section>

        <section className="document-section">
          <h2 className="section-heading">What I Do</h2>
          <ul className="content-list">
            <li>Build and ship apps quickly using modern tools</li>
            <li>Document the entire process on YouTube</li>
            <li>Share insights on indie development and bootstrapping</li>
            <li>Experiment with AI-assisted development workflows</li>
          </ul>
        </section>
      </div>
    </PageTransition>
  )
}

export default About
