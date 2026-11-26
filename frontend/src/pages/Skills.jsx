
import { skills } from '../data/portfolioData'
import { Code2, Palette, Database, Lightbulb } from 'lucide-react'

const icons = [Code2, Database, Palette, Lightbulb]

export default function Skills() {
  return (
    <section className="section-container inner-page">
      <p className="eyebrow">WHAT I WORK WITH</p>
      <h1 className="page-title">
        Skills & Tools<span className="accent-dot">.</span>
      </h1>

      <p className="page-description">
        Technologies, tools, and competencies I have developed
        through academic projects and continuous learning.
      </p>

      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index % icons.length]

          return (
            <article className="skill-card" key={group.category}>
              <div className="skill-icon">
                <Icon size={22} />
              </div>

              <h2>{group.category}</h2>

              <div className="skill-tags">
                {group.items.map(item => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
