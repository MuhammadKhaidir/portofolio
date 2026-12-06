import './About.css'
import { useProfile } from '../../profile/profileContext'

function About() {
  const { profile } = useProfile()
  const { headline, paragraphs } = profile.about

  return (
    <section id="about" className="about section">
      <div className="section-title">
        <span>01</span>
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <h3>{headline}</h3>

        <div className="about-text">
          {paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
