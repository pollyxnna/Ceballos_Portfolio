
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-category">{project.category}</span>
        <span className="project-number">
          {String(project.id).padStart(2, '0')}
        </span>
      </div>

      <div className="project-card-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>

        <div className="project-tags">
          {project.technologies.map(technology => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className="project-card-bottom">
        <span>{project.role}</span>

        {project.link ? (
          <a href={project.link} target="_blank" rel="noreferrer"
            aria-label={`View ${project.name}`}>
            <ArrowUpRight size={19} />
          </a>
        ) : (
          <span className="project-status">{project.status}</span>
        )}
      </div>
    </article>
  )
}
