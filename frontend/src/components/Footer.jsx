
import { Code2, BriefcaseBusiness, Mail, ArrowUpRight} from "lucide-react";
import { personalInfo } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h3>Let's create something meaningful.</h3>
          <p>Thank you for taking the time to explore my portfolio.</p>
        </div>

        <div className="footer-socials">
          <a href={personalInfo.github} target="_blank" rel="noreferrer"
            aria-label="GitHub">
            <Code2 size={19} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
            aria-label="LinkedIn">
            <BriefcaseBusiness size={19} />
          </a>
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail size={19} />
            </a>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Pauline Mae A. Ceballos</span>
        <a href="#top">Back to top <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  )
}
