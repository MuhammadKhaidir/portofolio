import './CustomHero.css'
import { useProfile } from '../../profile/profileContext'

// Hero sederhana buat mode "Create yours" (hero asli pakai aset & animasi
// karakter milik pemilik portofolio, jadi gak dipakai buat data orang lain).
function CustomHero() {
  const { profile } = useProfile()

  return (
    <section id="home" className={`custom-hero${profile.photo ? ' has-photo' : ''}`}>
      <div className="custom-hero-text">
        <p className="custom-hero-hello">Hello, I'm</p>
        <h1>{profile.name}</h1>
        {profile.role && <p className="custom-hero-role">{profile.role}</p>}

        <div className="custom-hero-actions">
          <a href="#/projects" className="custom-hero-btn is-primary">
            Lihat project
          </a>
          <a href="#/contact" className="custom-hero-btn">
            Kontak
          </a>
        </div>
      </div>

      {profile.photo && <img src={profile.photo} alt={profile.name} className="custom-hero-photo" />}
    </section>
  )
}

export default CustomHero
