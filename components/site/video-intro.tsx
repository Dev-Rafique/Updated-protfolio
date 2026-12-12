'use client'

import { FileDown, Play } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { site } from '@/lib/site'
import { Reveal, SectionHeading } from './reveal'

export function VideoIntro() {
  const [playing, setPlaying] = useState(false)
  const { id, title } = site.video

  return (
    <section aria-labelledby="video-title" id="intro-video" className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="video-title"
            eyebrow="Introduction"
            title="A quick hello, in my own words."
            intro="If you'd rather hear it than read it — a short video on who I am, how I work, and what I can help with."
          />
          <Reveal delay={0.1}>
            <a
              href={site.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-fit items-center gap-2 rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              <FileDown className="size-4" aria-hidden />
              View / Download CV
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-secondary">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex items-center justify-center"
                aria-label={`Play video: ${title}`}
              >
                <Image
                  src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute inset-0 bg-background/30" aria-hidden />
                <span className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-105">
                  <Play className="ml-0.5 size-6 fill-current" aria-hidden />
                </span>
                <span className="absolute bottom-4 left-4 rounded-md bg-background/85 px-2.5 py-1 font-mono text-xs text-foreground backdrop-blur">
                  Watch introduction
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
