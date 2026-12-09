import { Link } from 'react-router-dom'

function Services() {
  const services = [
    {
      title: 'Full Stack Web Development',
      description:
        'Responsive web applications with a React front end and a Node.js, Express and MongoDB back end, including REST APIs, JWT authentication, role-based access and full CRUD functionality.',
      tools: 'React, Node.js, Express, MongoDB, HTML, CSS, JavaScript',
    },
    {
      title: 'Database Design and Programming',
      description:
        'Relational database design and normalization, advanced SQL, and PL/SQL programming with stored procedures, functions, triggers and packages, as well as document databases.',
      tools: 'Oracle SQL, PL/SQL, SQL Developer, MongoDB',
    },
    {
      title: 'Software Systems Design',
      description:
        'Requirements analysis and system design with UML use case, class, sequence and state diagrams, MVC architecture and design patterns, with UX/UI and accessibility in mind.',
      tools: 'UML, Visio, MVC, design patterns',
    },
    {
      title: 'Digital Health and Health Information Systems',
      description:
        'Health information systems, clinical workflows, data privacy and interoperability, informed by seven years of work in a clinical medical laboratory using a Laboratory Information System.',
      tools: 'LIS, health information systems, interoperability',
    },
    {
      title: 'Programming',
      description:
        'Object-oriented applications with classes, inheritance, collections, file I/O and JSON serialization, plus scripting and command-line work on Linux.',
      tools: 'C#, Python, Java, JavaScript, Linux/Unix',
    },
    {
      title: 'Data Analytics and Visualization',
      description:
        'Cleaning, organizing and analysing data, then presenting it in clear dashboards and charts that support decisions.',
      tools: 'Tableau, Excel, Python',
    },
    {
      title: 'Quality Assurance and Testing',
      description:
        'Unit and end-to-end testing, API testing and performance audits, supported by quality-control and SOP practice from laboratory and production settings.',
      tools: 'Jest, Cypress, Postman, Lighthouse',
    },
    {
      title: 'Project Management',
      description:
        'Planning and delivering programs and team projects, from national anti-doping education programs to webinar series and Agile software projects.',
      tools: 'Jira, Agile, GitHub',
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
            The areas I work in, built on my Digital Health Engineering
            Technology studies and my experience in healthcare, quality
            assurance and project management.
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
