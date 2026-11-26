
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness
} from "lucide-react";

import { personalInfo, projects } from '../data/portfolioData'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <>
      <section className="hero section-container">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            Open to internship and job opportunities
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            {personalInfo.name}
            <span className="accent-dot">.</span>
          </h1>

          <h2>{personalInfo.title}</h2>

          <p className="hero-description">
            {personalInfo.introduction}
             I enjoy combining creativity and technology
            to build accessible and engaging digital solutions.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="button button-primary">
              Explore my work <ArrowRight size={17} />
            </Link>

            <Link to="/contact" className="button button-secondary">
              Let's connect
            </Link>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <Code2 size={19} /> GitHub
            </a>

            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <BriefcaseBusiness size={19} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
  src="/profile.jpeg"
  alt="Pauline Mae A. Ceballos"
  className="profile-photo"
/>
          <div className="visual-caption">
            <span>BASED IN</span>
            <strong>{personalInfo.location}</strong>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="section-container intro-strip-inner">
          <p>INTERESTED IN</p>
          <span>UI/UX Design</span>
          <span>Frontend Development</span>
          <span>Graphic and Creative Design</span>
        </div>
      </section>

      <section className="section-container section-spacing">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Featured Projects<span className="accent-dot">.</span></h2>
            <p>A few projects that represent my learning and experience.</p>
          </div>

          <Link to="/projects" className="text-link">
            View all projects <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="project-grid">
          {featuredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="cta-section section-container">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>Let's build something<br />great together.</h2>
        <Link to="/contact" className="button button-primary">
          Get in touch <ArrowRight size={17} />
        </Link>
      </section>
    </>
  )
}
