import { ArrowUpRight, FileDown, Mail } from 'lucide-react'
import { FaBehance, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { SiUpwork } from 'react-icons/si'
import { site } from '@/lib/site'
import { ContactForm } from './contact-form'
import { Reveal } from './reveal'

export function Contact() {
  const links = [
    site.email ? { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: Mail } : null,
    { label: 'Upwork', value: 'Hire me on Upwork', href: site.profiles.upwork, Icon: ArrowUpRight },
    { label: 'CV', value: 'View / download CV', href: site.cvUrl, Icon: FileDown },
  ].filter((l): l is NonNullable<typeof l> => Boolean(l))

  const socials = [
    { label: 'LinkedIn', href: site.profiles.linkedin, Icon: FaLinkedinIn },
    { label: 'GitHub', href: site.profiles.github, Icon: FaGithub },
    { label: 'Upwork', href: site.profiles.upwork, Icon: SiUpwork },
    { label: 'Behance', href: site.profiles.behance, Icon: FaBehance },
    { label: 'Instagram', href: site.profiles.instagram, Icon: FaInstagram },
  ]

  return (
    <section aria-labelledby="contact-title" id="contact" className="relative overflow-hidden border-t border-border bg-card/40">
      <div
        aria-hidden
        className="bg-blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_left,black_20%,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Contact</p>
            <h2 id="contact-title" className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              {"Have a Project in Mind? Let's Build Something Great."}
            </h2>
            <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
              {
                "Whether you need a website, eCommerce solution, custom application, AI integration, or business automation, let's discuss how I can help."
              }
            </p>
          </div>
          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{l.label}</span>
                  <span className="flex items-center gap-2 text-sm group-hover:text-primary">
                    {l.value}
                    <l.Icon className="size-4" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Find me online</p>
            <ul className="flex flex-wrap gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <Icon className="size-5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
