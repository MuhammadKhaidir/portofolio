import './Footer.css'
import { useProfile } from '../../profile/profileContext'

const SOCIALS = [
  { key: 'github', label: 'GitHub', icon: 'github' },
  { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin' },
  { key: 'instagram', label: 'Instagram', icon: 'instagram' },
  { key: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp' },
]

function Footer() {
  const { profile } = useProfile()

  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {profile.name}.
      </p>

      <div>
        {SOCIALS.filter((s) => profile.links[s.key]).map((s) => {
          const href = profile.links[s.key]
          const external = /^https?:\/\//i.test(href)
          return (
            <a
              key={s.key}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              // "#" = link placeholder; jangan sampai router hash lempar ke Home
              onClick={href === '#' ? (e) => e.preventDefault() : undefined}
            >
              <img
                src={`https://cdn.simpleicons.org/${s.icon}/ffffff`}
                alt=""
                className="footer-icon"
              />
              {s.label}
            </a>
          )
        })}
      </div>
    </footer>
  )
}

export default Footer
