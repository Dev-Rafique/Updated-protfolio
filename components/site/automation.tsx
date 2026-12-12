import { ChevronRight } from 'lucide-react'
import { useCases } from '@/lib/site'
import { Reveal, SectionHeading } from './reveal'

export function Automation() {
  return (
    <section aria-labelledby="automation-title" id="automation" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="automation-title"
          eyebrow="AI & automation"
          title="Systems that do the repetitive work for you."
          intro="Most businesses already have the tools. The gains come from connecting them. These are the kinds of systems I design and build — each shown as the path data takes."
        />

        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((u, i) => (
            <li key={u.title} className="bg-background">
              <Reveal delay={(i % 3) * 0.06} className="flex h-full flex-col gap-6 p-6">
                <div className="flex flex-col gap-2">
                  <h3 className="font-semibold">{u.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{u.description}</p>
                </div>
                <ol className="mt-auto flex flex-wrap items-center gap-1.5" aria-label={`${u.title} workflow`}>
                  {u.flow.map((step, idx) => (
                    <li key={step} className="flex items-center gap-1.5">
                      <span
                        className={`rounded-md border px-2 py-1 font-mono text-xs ${
                          idx === u.flow.length - 1
                            ? 'border-primary/50 bg-primary/10 text-primary'
                            : 'border-border text-muted-foreground'
                        }`}
                      >
                        {step}
                      </span>
                      {idx < u.flow.length - 1 ? (
                        <ChevronRight className="size-3.5 text-muted-foreground" aria-hidden />
                      ) : null}
                    </li>
                  ))}
                </ol>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
