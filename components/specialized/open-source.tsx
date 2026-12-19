import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { profile } from '@/content/profile'

const projects = [
  { name: 'kirigami', lang: 'Rust', description: 'Linter for ABAP and CDS', href: '/work/kirigami-abap-linter' },
  { name: 'origami', lang: 'Rust', description: 'Formatter for ABAP and CDS', href: '/work/origami-abap-formatter' },
  {
    name: 'Takt',
    lang: 'Swift',
    description: 'Menu bar time tracker with Azure DevOps booking',
    href: '/work/takt-time-tracker',
  },
  { name: 'skills-hub', lang: 'Rust', description: 'One library for every AI coding tool', href: '/work/skills-hub' },
  {
    name: 'macos-hud',
    lang: 'Rust',
    description: 'Heads-up display for your dev machine',
    href: 'https://github.com/nimble-123/macos-hud',
  },
  {
    name: 'dotfiles',
    lang: 'Shell',
    description: 'Fresh Mac to my desk in one command',
    href: 'https://github.com/nimble-123/dotfiles',
  },
]

export function OpenSource() {
  return (
    <section className="pb-12 md:pb-24">
      <div className="bg-card flex flex-col gap-10 rounded-2xl border p-8 md:flex-row md:p-10">
        <div className="space-y-3 md:w-1/3">
          <p className="text-primary text-xs font-semibold tracking-wider uppercase">Open Source</p>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Tools I build for SAP developers and my own desk
          </h2>
          <p className="text-muted-foreground">Written in Rust and Swift, local-first, open on GitHub.</p>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary inline-flex items-center text-sm font-medium hover:underline"
          >
            github.com/nimble-123 <ArrowRight className="ml-1 h-4 w-4" />
          </a>
        </div>
        <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((p) => {
            const external = p.href.startsWith('http')
            const content = (
              <>
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold">{p.name}</span>
                  <span className="text-muted-foreground text-xs">{p.lang}</span>
                </span>
                <span className="text-muted-foreground text-sm">{p.description}</span>
              </>
            )
            const className =
              'hover:border-primary/40 hover:bg-accent/40 flex h-full flex-col gap-1 rounded-lg border p-4 transition-colors'
            return (
              <li key={p.name}>
                {external ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={p.href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
