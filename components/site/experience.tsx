import { ArrowUpRight } from 'lucide-react'
import { experience } from '@/lib/site'
import { Reveal, SectionHeading } from './reveal'

export function Experience() {
  return (
    <section aria-labelledby="experience-title" id="experience" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Product work and client work."
          intro="Building for a WordPress product company taught me how sites are used at scale. Client work taught me how they're used by businesses that depend on them."
        />

        <ol className="relative flex flex-col gap-10 border-l border-border pl-8">
          {experience.map((job, i) => (
            <li key={job.org} className="relative">
              <span
                aria-hidden
                className="absolute -left-[37px] top-1.5 size-2.5 rounded-full border-2 border-background bg-primary ring-1 ring-primary"
              />
              <Reveal delay={i * 0.08} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
                    {job.href ? (
                      <a
                        href={job.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-1 hover:text-primary"
                      >
                        {job.org}
                        <ArrowUpRight className="size-4 opacity-60 group-hover:opacity-100" aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      job.org
                    )}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {job.role} · {job.context}
                  </p>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-px w-3 shrink-0 bg-primary" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
