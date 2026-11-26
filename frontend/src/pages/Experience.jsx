
import { experiences } from '../data/portfolioData'
import { BriefcaseBusiness } from 'lucide-react'

export default function Experience() {
  return (
    <section className="section-container inner-page">
      <p className="eyebrow">MY JOURNEY</p>
      <h1 className="page-title">
        Experience<span className="accent-dot">.</span>
      </h1>

      <p className="page-description">
        My organizational involvement, academic contributions,
        and experiences that have helped me grow.
      </p>

      <div className="timeline">
        {experiences.map((experience, index) => (
          <article className="timeline-item" key={index}>
            <div className="timeline-marker">
              <BriefcaseBusiness size={19} />
            </div>

            <div className="timeline-content">
              <span className="timeline-period">
                {experience.period}
              </span>

              <h2>{experience.position}</h2>
              <h3>{experience.organization}</h3>
              <p>{experience.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
