import './HomeLinks.css'
import { ROUTES } from '../../router'

// Lanjutan halaman Home setelah animasi hero: latar krem yang sama dengan
// stage hero, jadi transisinya mulus. Isinya pintu masuk ke tiap halaman.
function HomeLinks() {
  const pages = ROUTES.filter((route) => route.path !== '/')

  return (
    <section className="home-links" aria-labelledby="home-links-title">
      <h2 id="home-links-title">Lanjut ke mana?</h2>

      <ul className="home-links-list">
        {pages.map((page) => (
          <li key={page.path}>
            <a href={`#${page.path}`} className="home-link">
              <span className="home-link-title">{page.label}</span>
              <span className="home-link-desc">{page.desc}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default HomeLinks
