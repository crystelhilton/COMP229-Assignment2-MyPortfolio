import profilePicture from '../assets/crystel-hilton-profile.jpg'
import experience from '../data/experience.js'

const skills = [
  { name: 'Programming', list: 'C#, Python, Java, JavaScript, object-oriented programming' },
  { name: 'Web development', list: 'HTML, CSS, React, Node.js, Express, REST APIs, JWT authentication' },
  { name: 'Databases', list: 'Oracle SQL, PL/SQL (procedures, functions, triggers, packages), MongoDB, database design, normalization, data modelling' },
  { name: 'Systems design', list: 'Software systems design, UML, MVC, design patterns, UX/UI, interoperability, health information systems' },
  { name: 'Data', list: 'Data cleaning, data analysis, data visualization, Tableau, Excel' },
  { name: 'Testing and tools', list: 'Jest, Cypress, Postman, Lighthouse, Git, GitHub, Linux/Unix, Docker, Visual Studio, VS Code, Jira' },
  { name: 'Professional', list: 'Quality assurance, SOP documentation, project management, Agile, training and team coordination' },
]

function About() {
  return (
    <main className="about-page">

      {/* about me */}
      <section className="about-hero">
        <div className="section-container about-hero-grid">

          <div className="about-photo-column">
            <div className="about-photo-frame">
              <div className="about-photo-accent"></div>

              <img
                src={profilePicture}
                alt="Crystel Hilton"
                className="about-profile-picture"
              />
            </div>
          </div>

          <div className="about-introduction">
            <p className="section-label">ABOUT ME</p>

            <h1>Crystel Hilton</h1>

            <p className="about-title">
              Digital Health Engineering Technology Student · Junior Software Developer
            </p>

            <p className="about-lead">
              I am a Digital Health Engineering Technology student at
              Centennial College with more than eight years of professional
              experience in clinical laboratory operations, quality assurance,
              research and project management.
            </p>

            <p>
              I bring that healthcare background into software. This
              semester I built full stack applications with React, Node.js,
              Express and MongoDB, programmed Oracle databases with SQL and
              PL/SQL, and designed health systems using UML and software
              design patterns. I care about data accuracy, privacy and clear
              documentation, because I have seen how much they matter in a
              clinical setting.
            </p>

            {/* resume */}
            <a
              href="/Crystel_Hilton_General_Professional_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-button"
            >
              View My Resume
            </a>
          </div>

        </div>
      </section>


      {/* experience */}
      <section className="about-experience">
        <div className="section-container">
          <p className="section-label">EXPERIENCE</p>
          <h2>Work experience</h2>

          <div className="experience-list">
            {experience.map((job) => (
              <article className="experience-item" key={job.role}>
                <div className="experience-dates">{job.dates}</div>
                <div>
                  <h3>{job.role}</h3>
                  <p className="experience-place">{job.place}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* skills */}
      <section className="about-skills">
        <div className="section-container">
          <p className="section-label">SKILLS</p>
          <h2>Technical skills</h2>

          <dl className="skills-table">
            {skills.map((group) => (
              <div className="skills-row" key={group.name}>
                <dt>{group.name}</dt>
                <dd>{group.list}</dd>
              </div>
            ))}
          </dl>

          <h3 className="cert-heading">Certifications</h3>
          <ul className="cert-list">
            <li>Drugs in Sports – International Olympic Committee, 2021</li>
            <li>Immunohematology Training – Héma-Québec / P.A.C.E., 2019</li>
            <li>Phlebotomy Training – Princess Margaret Hospital Medical Laboratory, 2013</li>
          </ul>
        </div>
      </section>

    </main>
  )
}

export default About