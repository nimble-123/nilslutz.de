import Link from 'next/link'
import { profile } from '@/content/profile'
import { openSource } from '@/content/open-source'
import { getCaseStudies, getNotes } from '@/lib/content'
import { SidebarNav } from '@/components/ui/sidebar-nav'
import { ModeToggle } from '@/components/ui/theme-toggle'

export async function Sidebar() {
  const [caseStudies, notes] = await Promise.all([getCaseStudies(), getNotes()])
  const year = new Date().getFullYear()

  const stats = [
    { value: year - profile.sapSince, label: 'years with SAP' },
    { value: caseStudies.length, label: 'case studies' },
    { value: openSource.length, label: 'open-source tools' },
    { value: notes.length, label: 'articles' },
  ]

  return (
    <aside className="bg-panel border-border shrink-0 border-b lg:w-[360px] lg:border-r lg:border-b-0">
      <div className="flex flex-col gap-8 px-6 py-8 md:px-10 lg:sticky lg:top-0 lg:h-screen lg:gap-10 lg:overflow-y-auto lg:py-12">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <Link href="/" className="hover:text-primary text-[22px] font-semibold tracking-tight transition-colors">
              {profile.name}
            </Link>
            <p className="text-muted-foreground text-[15px]">{profile.role}</p>
          </div>
          <ModeToggle className="text-muted-foreground -mt-1 -mr-2" />
        </div>

        <p className="hidden text-[17px] leading-relaxed lg:block">{profile.statement}</p>

        <dl className="hidden grid-cols-2 gap-x-4 gap-y-6 lg:grid">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-muted-foreground text-[13px]">{stat.label}</dt>
              <dd className="text-[34px] leading-tight font-medium tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <SidebarNav />

        <footer className="text-muted-foreground hidden flex-col gap-2 text-sm lg:mt-auto lg:flex">
          <a href={`mailto:${profile.socials.email}`} className="text-primary hover:underline">
            {profile.socials.email}
          </a>
          <span className="flex flex-wrap gap-x-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href={profile.socials.community}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              SAP Community
            </a>
          </span>
          <span className="flex flex-wrap gap-x-3 font-mono text-xs">
            <span>
              {profile.location} · © {year}
            </span>
            <Link href="/legal-notice" className="hover:text-foreground">
              Legal
            </Link>
            <Link href="/privacy-policy" className="hover:text-foreground">
              Privacy
            </Link>
          </span>
        </footer>
      </div>
    </aside>
  )
}
