import { useState } from 'react'
import * as projectApi from '../api/api-project.js'
import RecordList from '../components/RecordList'
import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects.js'

const api = { ...projectApi, idName: 'projectId', objectName: 'project' }

const filters = ['All', 'Web Development', 'Software Design', 'Database', 'Data']

function Projects() {
  const [filter, setFilter] = useState('All')

  // show only the projects for the button I clicked
  const shown =
    filter === 'All' ? projects : projects.filter((p) => p.type === filter)

  return (
    <main className="projects-page">

      {/* intro */}
      <section className="projects-hero">
        <div className="section-container">
          <p className="section-label">PROJECTS</p>
          <h1>My projects</h1>
          <p className="projects-intro">
            Selected work from my role as a junior software developer and
            my Digital Health Engineering Technology courses: full stack
            web applications, database programming, software systems
            design and data visualization.
          </p>
        </div>
      </section>

      {/* all projects */}
      <section className="featured-projects">
        <div className="section-container">

          <h2 className="visually-hidden">All projects</h2>

          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? 'filter-btn active' : 'filter-btn'}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {shown.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>

        </div>
      </section>

      {/* tableau dashboard */}
      <section className="dashboard-section">
        <div className="section-container">
          <h2>Ontario Mortality Trends, 2013–2023</h2>
          <p className="projects-intro">
            My Tableau dashboard. You can filter it and hover over the charts.
          </p>

          <div className="project-visual tableau-visual">
            <iframe
              src="https://public.tableau.com/views/OntarioMortalityTrends20132023CrystelHilton/OntarioMortalityDashboard?:showVizHome=no&:embed=yes"
              title="Ontario Mortality Trends 2013 to 2023 Tableau Dashboard"
              className="tableau-iframe"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* project records (only shown when signed in, the admin can add, edit and delete) */}
      <RecordList
        label="Project"
        kicker="SIGNED IN"
        heading="Manage projects"
        api={api}
        signedInOnly={true}
      />

    </main>
  )
}

export default Projects
