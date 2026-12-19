import Link from 'next/link'
import { Metadata } from 'next'
import { profile } from '@/content/profile'
import { getCaseStudies, getNotes } from '@/lib/content'
import { PageMain } from '@/components/ui/page-main'
import { SectionHeading } from '@/components/ui/section-heading'
import { WorkTable } from '@/components/specialized/work-table'
import { OpenSourceGrid } from '@/components/specialized/open-source-grid'
import { NotesList } from '@/components/specialized/notes-list'

export const metadata: Metadata = {
  title: { absolute: 'Nils Lutz - SAP Solution Architect & Lead Developer' },
  description:
    'SAP Solution Architect & Lead Developer specializing in Clean Core, extensions with RAP, CAP, and Fiori on SAP S/4HANA and SAP BTP. API-first by design, agent-first in delivery.',
  openGraph: {
    title: 'Nils Lutz - SAP Solution Architect & Lead Developer',
    description:
      'SAP Solution Architect specializing in Clean Core architecture, extensions with RAP, CAP, and Fiori on SAP S/4HANA and SAP BTP.',
    url: 'https://nilslutz.de',
  },
}

export default async function Page() {
  const [caseStudies, notes] = await Promise.all([getCaseStudies(), getNotes()])

  return (
    <PageMain>
      <h1 className="sr-only">
        {profile.name}, {profile.role}
      </h1>
      <p className="text-[17px] leading-relaxed lg:hidden">{profile.statement}</p>

      <section id="work">
        <SectionHeading title="Work" meta="Year · Project · Role · Stack" />
        <WorkTable items={caseStudies.slice(0, 8)} />
        <Link href="/work" className="text-primary mt-4 inline-block text-sm hover:underline">
          All {caseStudies.length} case studies →
        </Link>
      </section>

      <section id="open-source">
        <SectionHeading title="Open source" />
        <OpenSourceGrid />
      </section>

      <section id="writing">
        <SectionHeading title="Writing" />
        <NotesList items={notes.slice(0, 4)} />
        <Link href="/notes" className="text-primary mt-4 inline-block text-sm hover:underline">
          All articles →
        </Link>
      </section>
    </PageMain>
  )
}
