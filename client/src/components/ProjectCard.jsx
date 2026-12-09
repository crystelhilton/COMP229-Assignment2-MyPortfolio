function ProjectCard({ project }) {
  return (
    <article className="project-card">

      {/* picture (some projects do not have one) */}
      {project.image && (
        <div className="project-card-image">
          <img src={project.image} alt={project.title} loading="lazy" />
        </div>
      )}

      {/* info */}
      <div className="project-card-body">
        <p className="project-card-role">{project.type} · {project.role}</p>
        <h3>{project.title}</h3>
        <p className="project-card-text">{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        {/* links */}
        <div className="project-card-links">
          {project.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>

    </article>
  )
}

export default ProjectCard
