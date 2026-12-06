import { useEffect, useState } from 'react'

// Router mini berbasis hash (#/about, #/skills, ...). Gak butuh dependency
// tambahan dan jalan di hosting statis mana pun (GitHub Pages, Vercel, dll)
// tanpa konfigurasi rewrite — refresh di halaman mana pun tetap aman.
export const ROUTES = [
  { path: '/', label: 'Home', desc: 'Kembali ke halaman utama.' },
  { path: '/about', label: 'About', desc: "Siapa saya dan apa yang sedang saya pelajari." },
  { path: '/skills', label: 'Skills', desc: 'Bahasa pemrograman, framework, dan tools yang saya pakai.' },
  { path: '/projects', label: 'Projects', desc: 'Game dan website yang sudah saya bangun.' },
  { path: '/experience', label: 'Experience', desc: 'Magang, organisasi, dan komunitas.' },
  { path: '/contact', label: 'Contact', desc: 'Punya proyek? Ayo ngobrol.' },
  {
    path: '/create',
    label: 'Create Yours',
    desc: 'Bikin portofolio versi kamu sendiri. Datanya sementara, hilang saat halaman ditutup.',
  },
]

const readPath = () => {
  const raw = window.location.hash.replace(/^#/, '').split('?')[0]
  const path = raw.startsWith('/') ? raw.replace(/\/+$/, '') || '/' : '/'
  return ROUTES.some((r) => r.path === path) ? path : '/'
}

export function useRoute() {
  const [path, setPath] = useState(readPath)

  useEffect(() => {
    const onChange = () => setPath(readPath())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return path
}
