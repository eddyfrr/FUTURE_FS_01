import { Helmet } from 'react-helmet-async'
import Aurora from './components/Aurora'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { profile } from './data/portfolio'

export default function App() {
  return (
    <div className="relative min-h-screen text-ink-100">
      <Helmet>
        <title>{profile.name}  {profile.title}</title>
        <meta name="description" content={profile.tagline} />
      </Helmet>

      <Aurora />
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
