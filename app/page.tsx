import { About } from '@/components/site/about'
import { Automation } from '@/components/site/automation'
import { Contact } from '@/components/site/contact'
import { CursorGlow } from '@/components/site/cursor-glow'
import { Experience } from '@/components/site/experience'
import { Hero } from '@/components/site/hero'
import { Process } from '@/components/site/process'
import { Projects } from '@/components/site/projects'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { Skills } from '@/components/site/skills'
import { VideoIntro } from '@/components/site/video-intro'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <CursorGlow />
      <SiteHeader />
      <main id="main" className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Automation />
        <VideoIntro />
        <Process />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
