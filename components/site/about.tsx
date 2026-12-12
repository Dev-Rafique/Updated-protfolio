import { BuildPipeline } from './build-pipeline'
import { Reveal, SectionHeading } from './reveal'

export function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-10">
          <SectionHeading id="about-title" eyebrow="About" title="I build websites that keep working after launch." />
          <Reveal delay={0.15}>
            <BuildPipeline />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex flex-col gap-5 text-pretty leading-relaxed text-muted-foreground">
          <p>
            {
              "For a little over five years I've been building websites for local businesses and clients abroad. Most of that work has been on WordPress, Shopify, Wix and Kajabi — business sites, online stores, course platforms, and the steady stream of fixes and improvements that come after a site goes live."
            }
          </p>
          <p>
            {
              "Page builders get a project most of the way. The part I enjoy is the rest: the custom template when a layout doesn't fit, the plugin conflict nobody can explain, the checkout that needs to talk to a CRM, the migration that has to happen without downtime. That's where I've learned most of what I know."
            }
          </p>
          <p>
            {
              "Lately my focus has been moving further into full-stack development, AI and automation — building custom apps with React and Next.js, wiring up workflows in n8n and Make, and adding AI where it genuinely saves someone time. I'm still a practical developer at heart: I care about solutions that are simple to run and that a business can grow into."
            }
          </p>
        </Reveal>
      </div>
    </section>
  )
}
