import './Contact.css'
import { useProfile } from '../../profile/profileContext'

function Contact() {
  const { profile } = useProfile()
  const { email } = profile.contact

  return (
    <section id="contact" className="contact">
      <p>HAVE A PROJECT IN MIND?</p>

      <h2>
        Let's work
        <br />
        <span>together.</span>
      </h2>

      {email ? (
        <a href={`mailto:${email}`}>Get In Touch ↗</a>
      ) : (
        <span className="contact-empty">Kontak belum diisi.</span>
      )}
    </section>
  )
}

export default Contact
