import { skillGroups } from '@/lib/site'
import { Reveal, SectionHeading } from './reveal'

export function Skills() {
  const professional = skillGroups.filter((g) => g.tier === 'professional')
  const building = skillGroups.filter((g) => g.tier === 'building')

  return (
    <section aria-labelledby="skills-title" id="skills" className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical expertise"
          title="What I use, and how deep it goes."
          intro="Skills are grouped by real experience. Solid markers are tools I use in professional client work. Outlined markers are technologies I'm actively building with and growing into."
        />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground" aria-hidden>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" /> Professional experience
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full border border-primary" /> Actively building
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Established</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {professional.map((g, i) => (
              <SkillCard key={g.id} group={g} index={i} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Growing specialization</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {building.map((g, i) => (
              <SkillCard key={g.id} group={g} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillCard({ group, index }: { group: (typeof skillGroups)[number]; index: number }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article className="flex h-full flex-col gap-5 rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary/40">
        <div className="flex flex-col gap-1.5">
          <h4 className="font-semibold">{group.title}</h4>
          <p className="text-sm leading-relaxed text-muted-foreground">{group.summary}</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 rounded-md bg-secondary px-2.5 py-1.5 text-sm text-secondary-foreground"
            >
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              {item}
              <span className="sr-only">(professional experience)</span>
            </li>
          ))}
          {group.growing?.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 rounded-md border border-dashed border-border px-2.5 py-1.5 text-sm text-muted-foreground"
            >
              <span className="size-1.5 rounded-full border border-primary" aria-hidden />
              {item}
              <span className="sr-only">(actively building)</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}
