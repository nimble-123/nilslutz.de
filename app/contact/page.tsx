import { profile } from '@/content/profile'
import { Metadata } from 'next'
import { PageMain } from '@/components/ui/page-main'
import { SectionHeading } from '@/components/ui/section-heading'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch for SAP S/4HANA and BTP architecture consulting, Clean Core strategies, or Side-by-Side Extension development. Available for enterprise projects and technical consulting.',
  openGraph: {
    title: 'Contact - Nils Lutz',
    description: 'Interested in robust SAP S/4HANA and BTP architectures or Clean Core strategies? Get in touch.',
    url: 'https://nilslutz.de/contact',
  },
}

const channels = [
  { label: 'Email', value: profile.socials.email, href: `mailto:${profile.socials.email}`, note: 'The fastest way' },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/nlsltz',
    href: profile.socials.linkedin,
    note: 'Connect professionally',
  },
  { label: 'GitHub', value: 'github.com/nimble-123', href: profile.socials.github, note: 'Code and open source' },
  { label: 'SAP Community', value: 'community.sap.com', href: profile.socials.community, note: 'Posts and activity' },
]

export default function ContactPage() {
  return (
    <PageMain>
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-[34px] leading-tight font-semibold tracking-tight">Contact</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Interested in robust SAP S/4HANA and BTP architectures or Clean Core strategies? Write me a line.
        </p>
        <p className="text-[15px]">
          <span className="bg-primary mr-2 inline-block h-2 w-2 rounded-full align-middle" aria-hidden="true" />
          Open for in-house and consulting work on BTP and architecture.
        </p>
      </header>

      <section>
        <SectionHeading title="Channels" />
        <ul>
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group border-border grid grid-cols-1 items-baseline gap-x-4 gap-y-1 border-b py-3.5 text-[15px] sm:grid-cols-[140px_minmax(0,1fr)_minmax(0,1fr)]"
              >
                <span className="text-muted-foreground font-mono text-[13px]">{c.label}</span>
                <span className="group-hover:text-primary font-medium transition-colors">{c.value}</span>
                <span className="text-muted-foreground hidden sm:block">{c.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageMain>
  )
}
