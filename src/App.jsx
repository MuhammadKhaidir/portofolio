import { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import HomeLinks from './components/Home/HomeLinks'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import { ROUTES, useRoute } from './router'

import './App.css'

const PAGES = {
  '/': () => (
    <>
      <Hero />
      <HomeLinks />
    </>
  ),
  '/about': About,
  '/skills': Skills,
  '/projects': Projects,
  '/experience': Experience,
  '/contact': Contact,
}

const SITE_TITLE = 'portfolio khaidir'

function App() {
  const path = useRoute()
  const Page = PAGES[path]
  const slug = path === '/' ? 'home' : path.slice(1)

  // Pindah halaman = mulai dari atas (tanpa smooth scroll biar gak "nyeret").
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const route = ROUTES.find((r) => r.path === path)
    document.title = path === '/' ? SITE_TITLE : `${route.label} | ${SITE_TITLE}`
  }, [path])

  return (
    <>
      <Navbar />
      <main key={path} className={`page page--${slug}`}>
        <Page />
      </main>
      <Footer />
    </>
  )
}

export default App
