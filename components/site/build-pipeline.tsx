'use client'

import { useEffect, useState } from 'react'
import { Check, GitCommit, Package, Rocket, ShieldCheck } from 'lucide-react'

const codeLines = [
  { indent: 0, tokens: [['kw', 'export async function '], ['fn', 'launch'], ['tx', '(site) {']] },
  { indent: 1, tokens: [['kw', 'await '], ['fn', 'build'], ['tx', '(site)']] },
  { indent: 1, tokens: [['kw', 'await '], ['fn', 'test'], ['tx', '(site.checkout)']] },
  { indent: 1, tokens: [['kw', 'await '], ['fn', 'sync'], ['tx', '(crm, '], ['st', "'leads'"], ['tx', ')']] },
  { indent: 1, tokens: [['kw', 'return '], ['fn', 'deploy'], ['tx', '({ downtime: '], ['st', '0'], ['tx', ' })']] },
  { indent: 0, tokens: [['tx', '}']] },
] as const

const stages = [
  { label: 'Commit', icon: GitCommit },
  { label: 'Build', icon: Package },
  { label: 'Test', icon: ShieldCheck },
  { label: 'Deploy', icon: Rocket },
]

const tokenClass = {
  kw: 'text-primary',
  fn: 'text-foreground',
  tx: 'text-muted-foreground',
  st: 'text-primary/70',
} as const

const TOTAL_STEPS = codeLines.length + stages.length + 3

export function BuildPipeline() {
  const [step, setStep] = useState(TOTAL_STEPS - 1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setStep(0)
    const id = window.setInterval(() => setStep((s) => (s + 1) % TOTAL_STEPS), 650)
    return () => window.clearInterval(id)
  }, [])

  const visibleLines = Math.min(step + 1, codeLines.length)
  const stageProgress = step - codeLines.length
  const shipped = stageProgress >= stages.length

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-border bg-card font-mono text-xs shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
          <span className="size-2.5 rounded-full bg-muted" />
        </div>
        <span className="text-muted-foreground">launch.ts</span>
        <span className={shipped ? 'text-primary' : 'text-muted-foreground'}>{shipped ? 'live' : 'running'}</span>
      </div>

      <div className="flex min-h-44 flex-col gap-1.5 px-4 py-4 leading-relaxed">
        {codeLines.slice(0, visibleLines).map((line, i) => (
          <div key={i} className="flex animate-in items-center gap-3 fade-in slide-in-from-left-1 duration-300">
            <span className="w-4 text-right text-muted-foreground/50">{i + 1}</span>
            <span style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
              {line.tokens.map(([kind, text], j) => (
                <span key={j} className={tokenClass[kind]}>
                  {text}
                </span>
              ))}
              {i === visibleLines - 1 && !shipped && (
                <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-primary" />
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-border px-4 py-4">
        {stages.map((stage, i) => {
          const done = stageProgress > i
          const active = stageProgress === i
          const Icon = done ? Check : stage.icon
          return (
            <div key={stage.label} className="flex flex-1 items-center gap-2">
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`flex size-8 items-center justify-center rounded-md border transition-colors duration-300 ${
                    done
                      ? 'border-primary bg-primary text-primary-foreground'
                      : active
                        ? 'animate-pulse border-primary text-primary'
                        : 'border-border text-muted-foreground'
                  }`}
                >
                  <Icon className="size-4" />
                </span>
                <span className={done || active ? 'text-foreground' : 'text-muted-foreground'}>{stage.label}</span>
              </div>
              {i < stages.length - 1 && (
                <span className="relative mb-5 h-px flex-1 overflow-hidden bg-border">
                  <span
                    className={`absolute inset-y-0 left-0 bg-primary transition-all duration-500 ${done ? 'w-full' : 'w-0'}`}
                  />
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
