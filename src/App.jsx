import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import { ThemeProvider } from './context/ThemeContext'

const About = lazy(() => import('./components/sections/About'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Projects = lazy(() => import('./components/sections/Projects'))
const Footer = lazy(() => import('./components/layout/Footer'))
const CommandPalette = lazy(() => import('./components/ui/CommandPalette'))

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteMounted, setPaletteMounted] = useState(false)
  const [projectTab, setProjectTab] = useState('featured')

  const openPalette = () => {
    setPaletteMounted(true)
    setPaletteOpen(true)
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteMounted(true)
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#faf9f6] text-[#0e1422] dark:bg-[#09090b] dark:text-[#f4f4f5] selection:bg-black/10 selection:text-inherit font-sans antialiased transition-colors duration-300">
        {/* Continuous soft multi-hue ambient backdrop synced dynamically to Studio Palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute -top-40 left-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.16] dark:opacity-[0.12] blur-[125px] transition-colors duration-500"
            style={{ backgroundColor: 'var(--brand-1)' }}
          />
          <div
            className="absolute top-32 right-[-8%] h-[460px] w-[460px] rounded-full opacity-[0.14] dark:opacity-[0.10] blur-[125px] transition-colors duration-500"
            style={{ backgroundColor: 'var(--brand-3)' }}
          />
          <div
            className="absolute bottom-[-10%] left-[25%] h-[420px] w-[520px] rounded-full opacity-[0.10] dark:opacity-[0.09] blur-[130px] transition-colors duration-500"
            style={{ backgroundColor: 'var(--brand-2)' }}
          />
        </div>

        <Navbar onOpenCommand={openPalette} />

        <main className="relative z-10">
          <Hero
            onJumpToLab={() => {
              setProjectTab('featured')
              window.setTimeout(() => {
                ;(document.getElementById('data-lab') || document.getElementById('projects'))?.scrollIntoView({ behavior: 'smooth' })
              }, 80)
            }}
          />

          <Suspense fallback={<div id="about" className="min-h-[420px] scroll-mt-24" />}>
            <About />
          </Suspense>

          <Suspense fallback={<div id="skills" className="min-h-[380px] scroll-mt-24" />}>
            <Skills />
          </Suspense>

          <Suspense fallback={<div id="projects" className="min-h-[520px] scroll-mt-24" />}>
            <Projects activeTab={projectTab} onTabChange={setProjectTab} />
          </Suspense>
        </main>

        <div className="relative z-10">
          <Suspense fallback={<div id="footer" className="min-h-[260px]" />}>
            <Footer />
          </Suspense>
        </div>

        {paletteMounted && (
          <Suspense fallback={null}>
            <CommandPalette
              open={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onSwitchProjectTab={setProjectTab}
            />
          </Suspense>
        )}
      </div>
    </ThemeProvider>
  )
}
