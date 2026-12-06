import './Projects.css'
import EmptySection from '../EmptySection'
import { useProfile } from '../../profile/profileContext'

function Projects() {
  const { profile } = useProfile()
  const projects = profile.projects

  if (projects.length === 0) {
    return <EmptySection id="projects" className="projects section" number="03" title="Projects" />
  }

  return (
    <section id="projects" className="projects section">
      <div className="section-title">
        <span>03</span>
        <h2>Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              {project.image ? (
                <img src={project.image} alt={project.title} />
              ) : (
                <span>PROJECT {project.number}</span>
              )}
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects