import { Link } from 'react-router-dom'

function Services() {
  const services = [
    {
      title: 'Web Development',
      description:
        'I build websites and web apps with React, Node.js and Express. I care about pages that are easy to use and work on phones too.',
      tools: 'HTML, CSS, JavaScript, React, Node.js, C#, Git',
    },
    {
      title: 'Databases and SQL',
      description:
        'I design databases, write SQL queries and build stored procedures, functions and triggers.',
      tools: 'Oracle SQL, PL/SQL, MongoDB',
    },
    {
      title: 'Digital Health',
      description:
        'With my background in healthcare, I can help plan and build systems for patients, clinics and health information.',
      tools: 'Systems design, UML, accessibility',
    },
    {
      title: 'Testing and QA',
      description:
        'I test websites and apps, find bugs and write clear notes so they can be fixed.',
      tools: 'Jest, Cypress, Postman, Lighthouse',
    },
    {
      title: 'Dashboards',
      description:
        'I turn data into charts and dashboards that are easy to read.',
      tools: 'Tableau, Excel',
    },
    {
      title: 'Research',
      description:
        'I can look into a problem, collect information and explain what I found in plain language.',
      tools: 'Research, reports, presentations',
    },
  ]

  return (
    <main className="services-page">

      {/* intro */}
      <section className="services-hero">
        <div className="section-container">
          <p className="section-label">SERVICES</p>
          <h1>What I can help with</h1>
          <p className="services-intro">
            These are the areas I work in and the tools I use.
          </p>
        </div>
      </section>

      {/* services */}
      <section className="services-list-section">
        <div className="section-container">
          <div className="simple-services">
            {services.map((service) => (
              <article className="simple-service" key={service.title}>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <p className="simple-service-tools">
                  <strong>Tools:</strong> {service.tools}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* contact */}
      <section className="services-contact">
        <div className="section-container">
          <h2>Have a project or a job in mind?</h2>
          <Link to="/contact" className="primary-btn">
            Contact me
          </Link>
        </div>
      </section>

    </main>
  )
}

export default Services
