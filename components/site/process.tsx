import { processSteps } from '@/lib/site'
import { Reveal, SectionHeading } from './reveal'

export function Process() {
  return (
    <section aria-labelledby="process-title" id="process" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="process-title"
          eyebrow="Process"
          title="How a project moves from idea to launch."
        />
        <ol className="grid gap-6 md:grid-cols-5 md:gap-4">
          {processSteps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.07} className="flex h-full flex-col gap-4 md:border-t md:border-border md:pt-6">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
