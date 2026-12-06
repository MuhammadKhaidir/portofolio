import { useState } from 'react'
import './Navbar.css'
import { ROUTES, useRoute } from '../../router'
import { useProfile } from '../../profile/profileContext'

function Navbar() {
  const path = useRoute()
  const { profile } = useProfile()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className={`navbar${open ? ' is-open' : ''}`} aria-label="Navigasi utama">
      <a href="#/" className="navbar-logo" onClick={close}>
        {profile.name.toUpperCase()}.
      </a>

      <div className="navbar-links" id="navbar-links">
        {ROUTES.map((route) => (
          <a
            key={route.path}
            href={`#${route.path}`}
            aria-current={route.path === path ? 'page' : undefined}
            onClick={close}
          >
            {route.label}
          </a>
        ))}
      </div>

      <a href="#/contact" className="navbar-button" onClick={close}>
        Let's Talk
      </a>

      <button
        type="button"
        className="navbar-toggle"
        aria-expanded={open}
        aria-controls="navbar-links"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}

export default Navbar
