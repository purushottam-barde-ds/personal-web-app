import { useReducedMotion } from 'motion/react'
import { profile } from './data/profile.ts'
import { Hero } from './components/Hero.tsx'
import { About } from './components/About.tsx'
import { Experience } from './components/Experience.tsx'
import { Projects } from './components/Projects.tsx'
import { Skills } from './components/Skills.tsx'
import { Education } from './components/Education.tsx'
import { Gallery, Interests } from './components/Interests.tsx'
import { Contact } from './components/Contact.tsx'
import { Loader } from './components/Loader.tsx'
import { Navbar, type NavItem } from './components/Navbar.tsx'
import { SideRail } from './components/SideRail.tsx'
import { Starfield } from './components/Starfield.tsx'

const candidates = [
  { id: 'about', label: 'About', show: true },
  { id: 'experience', label: 'Experience', show: !!profile.experience?.length },
  { id: 'projects', label: 'Projects', show: !!profile.projects?.length },
  { id: 'skills', label: 'Skills', show: !!profile.skills?.length },
  { id: 'education', label: 'Education', show: !!profile.education?.length },
  {
    id: 'interests',
    label: 'Interests',
    show: !!(profile.professionalInterests?.length || profile.personalInterests?.length),
  },
  { id: 'gallery', label: 'Gallery', show: !!profile.gallery?.length },
  {
    id: 'contact',
    label: 'Contact Me',
    show: !!(
      profile.contactPhone ||
      profile.social?.linkedin ||
      profile.social?.youtube ||
      profile.googleMapsUrl ||
      profile.contactEmail
    ),
  },
]

const navItems: NavItem[] = candidates
  .filter((section) => section.show)
  .map((section, index) => ({ id: section.id, label: section.label, number: String(index + 1).padStart(2, '0') }))

const numberOf = (id: string) => navItems.find((item) => item.id === id)?.number ?? ''

function MapView({ url }: { url: string }) {
  return (
    <main className="fixed inset-0 z-50 bg-night">
      <iframe
        src={url}
        title="Google Maps location"
        allowFullScreen
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-dvh w-full border-0"
      />
    </main>
  )
}

export default function App() {
  const reduce = useReducedMotion()
  const isMapView = new URLSearchParams(window.location.search).get('view') === 'map'

  if (isMapView && profile.googleMapsUrl) return <MapView url={profile.googleMapsUrl} />

  return (
    <>
      <Loader />
      {!reduce && <Starfield />}
      <Navbar items={navItems} />
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 md:px-20 lg:px-24">
        <main>
          <Hero profile={profile} hasProjects={!!numberOf('projects')} />
          <About profile={profile} number={numberOf('about')} />
          <Experience entries={profile.experience} number={numberOf('experience')} />
          <Projects projects={profile.projects} number={numberOf('projects')} />
          <Skills groups={profile.skills} number={numberOf('skills')} />
          <Education entries={profile.education} number={numberOf('education')} />
          <Interests
            professional={profile.professionalInterests}
            personal={profile.personalInterests}
            number={numberOf('interests')}
          />
          <Gallery images={profile.gallery} number={numberOf('gallery')} />
          <Contact profile={profile} number={numberOf('contact')} />
        </main>
        <footer className="flex flex-col items-center gap-4 border-t border-slate/20 py-10 text-center font-mono text-xs text-slate">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            {profile.city}, {profile.country}
          </p>
        </footer>
      </div>
      <SideRail social={profile.social} />
    </>
  )
}
