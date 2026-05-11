import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Gallery } from './components/Gallery'
import { About } from './components/About'
import { Testimonials } from './components/Testimonials'
import { ProjectDetails } from './components/ProjectDetails'
import { ContactFooter } from './components/ContactFooter'

export default function App() {
  return (
    <div dir="rtl" lang="he" className="min-h-screen bg-cream-50">
      <Header />
      <main id="top">
        <Hero />
        <Gallery />
        <About />
        <Testimonials />
        <ProjectDetails />
        <ContactFooter />
      </main>
    </div>
  )
}
