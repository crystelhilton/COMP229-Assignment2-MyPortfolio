import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-crystel.jpg'
import greyPhoto from '../assets/crystel-grey.jpg'
import hatilleImg from '../assets/projects/hatille.jpg'
import nousMetierImg from '../assets/projects/nous-metier.jpg'
import voiceCareImg from '../assets/projects/voice-care-connect.jpg'

function Home() {
  return (
    <main className="home-page">

      {/* hello */}
      <section
        className="hello-section"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="section-container">
          <h1>
            Hello, I'm
            <br />
            Crystel Hilton.
          </h1>

          <p className="hello-role">
            Junior software developer +
            <br />
            Digital Health Engineering Technology student
          </p>

          <Link to="/projects" className="pill-btn">
            <span>View My Projects</span>
            <span className="pill-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* who I am */}
      <section className="who-section">
        <div className="section-container">
          <p className="who-label">Who I Am and What I Do</p>

          <p className="who-text">
            <strong>My name is Crystel Hilton.</strong>
            <br />
            I'm a junior software developer and a Digital Health
            Engineering Technology student at Centennial College in
            Toronto, with more than eight years of experience as a
            medical laboratory technician, in quality assurance and in
            project management. I build full stack web applications,
            program databases and design health information systems.
          </p>

          <p className="who-text">
            This semester I tested and deployed this portfolio with Jest,
            Cypress and Render, and I am open to junior developer and
            health informatics opportunities.
          </p>

          <Link to="/about" className="who-link">
            More about me →
          </Link>
        </div>
      </section>

      {/* projects */}
      <section className="worked-section">
        <div className="section-container">
          <h2>
            I am fortunate to have worked
            <br />
            on these projects
          </h2>

          <div className="worked-list">
            <Link to="/projects" className="worked-item">
              <img src={hatilleImg} alt="" />
              <span>Hatille.com</span>
            </Link>

            <Link to="/projects" className="worked-item">
              <img src={nousMetierImg} alt="" />
              <span>Nous Métier</span>
            </Link>

            <Link to="/projects" className="worked-item">
              <img src={voiceCareImg} alt="" />
              <span>Voice Care Connect</span>
            </Link>
          </div>
        </div>
      </section>

      {/* my goal */}
      <section className="goal-section">
        <div className="goal-photo">
          <img src={greyPhoto} alt="Crystel Hilton" />
        </div>

        <div className="goal-text">
          <h2>What I'm Working Toward</h2>

          <p className="goal-quote">
            "I want to help build digital health tools that are
            reliable, easy to use, and made with the people who use
            them in mind."
          </p>

          <p className="goal-name">– Crystel Hilton</p>
          <p className="goal-school">
            Digital Health Engineering Technology, Centennial College
          </p>
        </div>
      </section>

      {/* contact */}
      <section className="touch-section">
        <div className="section-container touch-grid">
          <h2>Get in Touch</h2>

          <div className="touch-details">
            <div>
              <p className="touch-label">Email:</p>
              <a href="mailto:crystelhilton@gmail.com">crystelhilton@gmail.com</a>
            </div>

            <div>
              <p className="touch-label">Location:</p>
              <p>Toronto, Ontario, Canada</p>
            </div>

            <div>
              <p className="touch-label">GitHub:</p>
              <a href="https://github.com/crystelhilton" target="_blank" rel="noopener noreferrer">
                github.com/crystelhilton
              </a>
            </div>

            <div>
              <p className="touch-label">LinkedIn:</p>
              <a href="https://www.linkedin.com/in/crystelhilton" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/crystelhilton
              </a>
            </div>

            <div>
              <p className="touch-label">Message:</p>
              <Link to="/contact">Send me a message</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

export default Home
