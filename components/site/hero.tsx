'use client'

import { ArrowRight, FileDown, Play } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { site } from '@/lib/site'
import { SystemDiagram } from './system-diagram'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease },
        }

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-36">
      <div
        aria-hidden
        className="bg-blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-28">
        <div className="flex flex-col gap-7">
          <motion.div {...enter(0)} className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">{"Hello, I'm Rafique Hasan"}</p>
            {site.availableForWork ? (
              <span className="flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-signal" aria-hidden />
                Available for new projects
              </span>
            ) : null}
          </motion.div>

          <motion.h1
            {...enter(0.08)}
            id="hero-title"
            className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Building Digital Experiences, Intelligent Systems{' '}
            <span className="text-primary">{'&'} Scalable Solutions.</span>
          </motion.h1>

          <motion.p {...enter(0.16)} className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {
              "I'm a Web Developer with 5+ years of experience building modern websites, eCommerce platforms, custom web applications, and business-focused digital solutions. I combine web technologies, AI integration, and automation to help businesses solve real problems."
            }
          </motion.p>

          <motion.div {...enter(0.24)} className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {"Let's Work Together"}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href="#work"
              className="flex h-11 items-center rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Explore My Work
            </a>
          </motion.div>

          <motion.div {...enter(0.32)} className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={site.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <FileDown className="size-4" aria-hidden />
              Download CV
            </a>
            <a href="#intro-video" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
              <Play className="size-4" aria-hidden />
              Watch Introduction
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="flex flex-col gap-4"
        >
          <PortraitSlot />
          <SystemDiagram />
        </motion.div>
      </div>
    </section>
  )
}

function PortraitSlot() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card/70 p-4">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-full p-0.5">
        <div aria-hidden className="bg-ring-gradient animate-ring-spin absolute inset-0 rounded-full" />
        <Image
          src={site.photo || '/placeholder.svg'}
          alt={`Portrait of ${site.name}`}
          width={128}
          height={128}
          priority
          className="relative size-full rounded-full border-2 border-card object-cover object-top"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-medium">{site.name}</p>
        <p className="font-mono text-xs leading-relaxed text-muted-foreground">{site.title}</p>
      </div>
    </div>
  )
}
