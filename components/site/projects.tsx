import { ArrowUpRight } from 'lucide-react'
import { projects, upcomingWork, type Project } from '@/lib/site'
import { ProjectDetails } from './project-details'
import { Reveal, SectionHeading } from './reveal'

export function Projects() {
  return (
    <section aria-labelledby="work-title" id="work" className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="work-title"
          eyebrow="Featured work"
          title="Selected projects & case studies."
          intro="Work I can speak to directly. Each card opens a short case study: the problem, what I did, and the tools involved."
        />

        <div className="flex flex-col gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProjectCard project={p} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <aside
            aria-labelledby="upcoming-title"
            className="flex flex-col gap-5 rounded-xl border border-dashed border-border p-6 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex max-w-md flex-col gap-1.5">
              <h3 id="upcoming-title" className="font-semibold">
                More case studies in preparation
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {
                  "Some client work is covered by confidentiality. I'm adding case studies as clients approve them — details are available on request."
                }
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {upcomingWork.map((w) => (
                <li key={w} className="rounded-md bg-secondary px-2.5 py-1.5 font-mono text-xs text-secondary-foreground">
                  {w}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

function ProjectCard({ project, reverse }: { project: Project; reverse: boolean }) {
  return (
    <article className="group grid overflow-hidden rounded-xl border border-border bg-background transition-colors hover:border-primary/40 lg:grid-cols-2">
      <div className={`border-b border-border bg-secondary/50 p-6 lg:border-b-0 ${reverse ? 'lg:order-2 lg:border-l' : 'lg:border-r'}`}>
        <PreviewFrame project={project} />
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-8">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs text-primary">{project.industry}</p>
          <h3 className="text-xl font-semibold">{project.name}</h3>
          <p className="text-pretty leading-relaxed text-muted-foreground">{project.overview}</p>
        </div>
        <dl className="flex flex-col gap-1 text-sm">
          <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">My role</dt>
          <dd>{project.role}</dd>
        </dl>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((s) => (
            <li key={s} className="rounded-md border border-border px-2 py-1 font-mono text-xs text-muted-foreground">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
          <ProjectDetails project={project} />
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Visit live site
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

/* Abstract wireframe, not a screenshot: real screenshots go here once approved. */
function PreviewFrame({ project }: { project: Project }) {
  return (
    <div
      role="img"
      aria-label={`Illustrative wireframe for ${project.name}`}
      className="flex h-full min-h-56 flex-col overflow-hidden rounded-lg border border-border bg-background shadow-sm transition-transform duration-500 group-hover:-translate-y-1"
    >
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="ml-2 h-4 flex-1 rounded bg-secondary" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        {project.preview === 'theme' ? (
          <>
            <div className="h-3 w-1/3 rounded bg-primary/60" />
            <div className="h-6 w-3/4 rounded bg-secondary" />
            <div className="h-2 w-2/3 rounded bg-secondary" />
            <div className="mt-2 grid flex-1 grid-cols-3 gap-2">
              <div className="rounded border border-dashed border-border" />
              <div className="rounded border border-dashed border-primary/50 bg-primary/5" />
              <div className="rounded border border-dashed border-border" />
            </div>
          </>
        ) : project.preview === 'templates' ? (
          <div className="grid flex-1 grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((n) => (
              <div key={n} className="flex flex-col gap-1.5 rounded border border-border p-2">
                <div className={`flex-1 rounded ${n === 1 ? 'bg-primary/20' : 'bg-secondary'}`} />
                <div className="h-1.5 w-2/3 rounded bg-secondary" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <div className="h-3 w-16 rounded bg-primary/60" />
              <div className="flex gap-1.5">
                <div className="h-2 w-8 rounded bg-secondary" />
                <div className="h-2 w-8 rounded bg-secondary" />
                <div className="h-2 w-8 rounded bg-secondary" />
              </div>
            </div>
            <div className="flex flex-1 items-center gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <div className="h-5 w-full rounded bg-secondary" />
                <div className="h-5 w-4/5 rounded bg-secondary" />
                <div className="mt-1 h-4 w-20 rounded bg-primary/40" />
              </div>
              <div className="aspect-square w-2/5 rounded bg-secondary" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
