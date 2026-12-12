'use client'

import { ArrowRight, X } from 'lucide-react'
import { useRef } from 'react'
import type { Project } from '@/lib/site'

export function ProjectDetails({ project }: { project: Project }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = `${project.slug}-case-title`

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="group/btn flex items-center gap-1.5 text-sm font-medium text-primary"
      >
        Read case study
        <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        className="m-auto w-[min(640px,calc(100%-2rem))] rounded-xl border border-border bg-popover p-0 text-popover-foreground backdrop:bg-background/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-6 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-xs text-primary">{project.industry}</p>
              <h3 id={titleId} className="text-xl font-semibold">
                {project.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="flex size-8 items-center justify-center rounded-md border border-border"
              aria-label="Close case study"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <dl className="flex flex-col gap-5 text-sm leading-relaxed">
            {[
              ['Overview', project.overview],
              ['My role', project.role],
              ['The problem', project.problem],
              ['The solution', project.solution],
            ].map(([term, value]) => (
              <div key={term} className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className="flex flex-col gap-2">
              <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Technologies</dt>
              <dd className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-md bg-secondary px-2 py-1 font-mono text-xs">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </dialog>
    </>
  )
}
