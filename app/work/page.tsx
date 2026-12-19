import { getCaseStudies } from '@/lib/content'
import { CaseStudyList } from '@/components/specialized/case-study-list'
import { PageMain } from '@/components/ui/page-main'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Selected SAP S/4HANA and BTP projects demonstrating Clean Core architecture, Side-by-Side Extensions, event-driven integration, and enterprise patterns. Real-world implementations with CAP, RAP, and Fiori.',
  openGraph: {
    title: 'Case Studies - Nils Lutz',
    description:
      'Selected SAP S/4HANA and BTP projects demonstrating Clean Core architecture, Side-by-Side Extensions, and enterprise integration patterns.',
    url: 'https://nilslutz.de/work',
  },
}

export default async function WorkPage() {
  const caseStudies = await getCaseStudies()

  return (
    <PageMain className="gap-10">
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-[34px] leading-tight font-semibold tracking-tight">Case Studies</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Clean Core architecture on SAP S/4HANA and BTP, extensions, integration, and the open-source tools that check
          the standards.
        </p>
      </header>
      <CaseStudyList items={caseStudies} />
    </PageMain>
  )
}
