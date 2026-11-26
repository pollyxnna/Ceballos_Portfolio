
import { personalInfo } from '../data/portfolioData'
import { GraduationCap, MapPin, Palette, Code2 } from 'lucide-react'

export default function About() {
  return (
    <section className="section-container inner-page">
      <p className="eyebrow">GET TO KNOW ME</p>
      <h1 className="page-title">
        About Me<span className="accent-dot">.</span>
      </h1>

      <div className="about-grid">
        <div className="about-main">
          <h2>A little about who I am.</h2>
          <p>{personalInfo.about}</p>

          <p>
            I am particularly interested in the intersection
            of design and development, where usability,
            creativity and functionality come together.
            Beyond programming, I enjoy exploring my creative 
            side through designing publication materials, 
            creating graphic layouts and developing visual content.
          </p>

          <p>
            My goal is to continue developing my technical
            and creative skills while contributing to projects
            that create meaningful user experiences.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <GraduationCap />
            <div>
              <span>EDUCATION</span>
              <strong>Bachelor of Science in Computer Science</strong>
              <p>Pamantasan ng Cabuyao</p>
            </div>
          </div>

          <div className="detail-card">
            <MapPin />
            <div>
              <span>LOCATION</span>
              <strong>{personalInfo.location}</strong>
            </div>
          </div>

          <div className="detail-card">
            <Palette />
            <div>
              <span>CAREER INTEREST</span>
              <strong>UI/UX Design</strong>
            </div>
          </div>

          <div className="detail-card">
            <Code2 />
            <div>
              <span>ALSO INTERESTED IN</span>
              <strong>Frontend Development</strong>
              <strong>Graphic and Creative Design</strong>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
