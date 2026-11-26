
import { useState } from 'react'
import { projects } from '../data/portfolioData'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const categories = [
    'All',
    ...new Set(projects.map(project => project.category))
  ]

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter)

  return (
    <section className="section-container inner-page">
      <p className="eyebrow">MY WORK</p>
      <h1 className="page-title">
        Projects<span className="accent-dot">.</span>
      </h1>

      <p className="page-description">
        A collection of academic, collaborative, and personal
        projects that showcase my skills and interests.
      </p>

      <div className="filter-list">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`filter-button ${
              filter === category ? 'selected' : ''
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
