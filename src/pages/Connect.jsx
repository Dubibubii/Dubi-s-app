import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

function Connect() {
  const navigate = useNavigate()

  const socials = [
    {
      name: 'YouTube',
      handle: '@Dubibubii',
      url: 'https://www.youtube.com/@Dubibubii',
    },
    {
      name: 'Twitter / X',
      handle: '@DubiBuubii',
      url: 'https://twitter.com/DubiBuubii',
    },
    {
      name: 'Instagram',
      handle: '@DubiBuubii',
      url: 'https://instagram.com/DubiBuubii',
    },
    {
      name: 'TikTok',
      handle: '@DubiBuubii',
      url: 'https://tiktok.com/@DubiBuubii',
    },
  ]

  return (
    <PageTransition>
      <div className="page-container">
        <div className="back-link" onClick={() => navigate('/')}>
          &larr; Back
        </div>

        <header className="page-header">
          <h1 className="page-title">Connect</h1>
          <p className="page-subtitle">find me on the internet</p>
        </header>

        <section className="document-section">
          <div className="social-links">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <span className="social-name">{social.name}</span>
                <span className="social-handle">{social.handle}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="document-section">
          <h2 className="section-heading">Get in Touch</h2>
          <div className="content-block">
            <p className="content-text">
              For business inquiries, collaborations, or just to say hello,
              the best way to reach me is through DMs on any of the platforms above.
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

export default Connect
