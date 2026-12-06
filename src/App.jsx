import { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import HomeLinks from './components/Home/HomeLinks'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Contact from './components/Contact/Contact'
import Create from './components/Create/Create'
import CustomHero from './components/Home/CustomHero'
import PreviewBanner from './components/PreviewBanner/PreviewBanner'
import { ProfileProvider } from './profile/ProfileProvider'
import { useProfile } from './profile/profileContext'
import Footer from './components/Footer/Footer'
import { ROUTES, useRoute } from './router'

import './App.css'

function Home() {
  const { profile } = useProfile()

  return (
    <>
      {profile.isCustom ? <CustomHero /> : <Hero />}
      <HomeLinks />
    </>
  )
}

const PAGES = {
  '/': Home,
  '/about': About,
  '/skills': Skills,
  '/projects': Projects,
  '/experience': Experience,
  '/contact': Contact,
  '/create': Create,
}

function Site() {
  const path = useRoute()
  const { profile } = useProfile()
  const siteTitle = `portfolio ${profile.name.toLowerCase()}`
  const Page = PAGES[path]
  const slug = path === '/' ? 'home' : path.slice(1)

  // Pindah halaman = mulai dari atas (tanpa smooth scroll biar gak "nyeret").
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const route = ROUTES.find((r) => r.path === path)
    document.title = path === '/' ? siteTitle : `${route.label} | ${siteTitle}`
  }, [path, siteTitle])

  return (
    <>
      <Navbar />
      <main key={path} className={`page page--${slug}`}>
        <Page />
      </main>
      <Footer />
      <PreviewBanner />
    </>
  )
}

function App() {
  return (
    <ProfileProvider>
      <Site />
    </ProfileProvider>
  )
}

export default App
