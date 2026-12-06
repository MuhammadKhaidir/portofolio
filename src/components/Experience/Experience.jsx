import { useState, useEffect, useCallback } from 'react'
import './Experience.css'
import EmptySection from '../EmptySection'
import { useProfile } from '../../profile/profileContext'

function ExperienceItem({ date, title, company, description, image, imageAlt, rotated, onOpenLightbox }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={`experience-item${isOpen ? ' is-open' : ''}`}>
      <div className="experience-date">{date}</div>

      <div className="experience-content">
        <div className="experience-text">
          <h3>{title}</h3>
          <p className="experience-company">{company}</p>
          <p className="experience-description">{description}</p>

          {image && (
            <button
              type="button"
              className="experience-toggle"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {isOpen ? 'Sembunyikan Foto' : 'Lihat Foto'}
            </button>
          )}
        </div>

        {image && (
          <div className={`experience-image${rotated ? ' is-rotated' : ''}`}>
            <button
              type="button"
              className="experience-image-trigger"
              onClick={() => onOpenLightbox(image, imageAlt, rotated)}
              aria-label={`Buka foto ${imageAlt}`}
            >
              <img src={image} alt={imageAlt} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function Experience() {
  const { profile } = useProfile()
  const experience = profile.experience
  const [lightbox, setLightbox] = useState(null) // { src, alt, rotated }

  const openLightbox = useCallback((src, alt, rotated) => {
    setLightbox({ src, alt, rotated: Boolean(rotated) })
  }, [])

  const closeLightbox = useCallback(() => {
    setLightbox(null)
  }, [])

  useEffect(() => {
    if (!lightbox) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightbox, closeLightbox])

  if (experience.length === 0) {
    return <EmptySection id="experience" className="experience section" number="04" title="Experience" />
  }

  return (
    <section id="experience" className="experience section">
      <div className="section-title">
        <span>04</span>
        <h2>Experience</h2>
      </div>

      {experience.map((item, i) => (
        <ExperienceItem key={i} {...item} onOpenLightbox={openLightbox} />
      ))}

      {lightbox && (
        <div
          className="experience-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="experience-lightbox-close"
            onClick={closeLightbox}
            aria-label="Tutup"
          >
            &times;
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className={`experience-lightbox-img${lightbox.rotated ? ' is-rotated' : ''}`}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}

export default Experience