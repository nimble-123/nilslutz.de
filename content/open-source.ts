export type OpenSourceProject = {
  name: string
  lang: string
  description: string
  /** Internal case study path or external GitHub URL. */
  href: string
}

export const openSource: OpenSourceProject[] = [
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
    description: 'Heads-up display for a developer machine',
    href: 'https://github.com/nimble-123/macos-hud',
  },
  {
    name: 'dotfiles',
    lang: 'Shell',
    description: 'A fresh Mac to my desk in one command',
    href: 'https://github.com/nimble-123/dotfiles',
  },
]
