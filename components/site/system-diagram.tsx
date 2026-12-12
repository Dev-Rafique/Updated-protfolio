'use client'

import { Bot, Database, Globe, Workflow, Users } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

const nodes = [
  { id: 'web', label: 'Website', sub: 'WordPress · Shopify · Next.js', x: 16, y: 22, Icon: Globe },
  { id: 'api', label: 'API layer', sub: 'REST · Webhooks', x: 50, y: 50, Icon: Database },
  { id: 'ai', label: 'AI agent', sub: 'LLM · RAG', x: 84, y: 22, Icon: Bot },
  { id: 'flow', label: 'Automation', sub: 'n8n · Make', x: 16, y: 80, Icon: Workflow },
  { id: 'crm', label: 'CRM', sub: 'GoHighLevel · HubSpot', x: 84, y: 80, Icon: Users },
]

const edges: [string, string][] = [
  ['web', 'api'],
  ['api', 'ai'],
  ['api', 'flow'],
  ['api', 'crm'],
]

const pos = Object.fromEntries(nodes.map((n) => [n.id, n]))

export function SystemDiagram() {
  const reduce = useReducedMotion()

  return (
    <figure className="relative overflow-hidden rounded-xl border border-border bg-card/70">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        </div>
        <p className="font-mono text-xs text-muted-foreground">system.map</p>
        <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-signal" aria-hidden />
          live
        </span>
      </div>

      <div className="relative aspect-[4/3] w-full">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {edges.map(([a, b]) => (
            <g key={`${a}-${b}`}>
              <line
                x1={pos[a].x}
                y1={pos[a].y}
                x2={pos[b].x}
                y2={pos[b].y}
                stroke="var(--border)"
                strokeWidth="0.6"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={pos[a].x}
                y1={pos[a].y}
                x2={pos[b].x}
                y2={pos[b].y}
                stroke="var(--primary)"
                strokeWidth="1.5"
                strokeDasharray="4 20"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="animate-dash"
              />
            </g>
          ))}
        </svg>

        {nodes.map((n, i) => (
          <motion.div
            key={n.id}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 + i * 0.08 }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <span
              className={`flex size-10 items-center justify-center rounded-lg border bg-background ${
                n.id === 'api' ? 'border-primary/60 text-primary' : 'border-border text-foreground'
              }`}
            >
              <n.Icon className="size-4" aria-hidden />
            </span>
            <span className="whitespace-nowrap text-xs font-medium">{n.label}</span>
            <span className="hidden whitespace-nowrap font-mono text-[11px] text-muted-foreground sm:block">{n.sub}</span>
          </motion.div>
        ))}
      </div>
      <figcaption className="sr-only">
        Diagram of how a website connects through an API layer to an AI agent, automation workflows and a CRM.
      </figcaption>
    </figure>
  )
}
