import { getNotes } from '@/lib/content'
import { Metadata } from 'next'
import { PageMain } from '@/components/ui/page-main'
import { SectionHeading } from '@/components/ui/section-heading'
import { NotesList } from '@/components/specialized/notes-list'

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Technical writing on SAP CAP patterns, Clean Core architecture, design patterns, and pragmatic guides for enterprise development. Insights on Repository Pattern, Dependency Injection, and event-driven architectures.',
  openGraph: {
    title: 'Writing - Nils Lutz',
    description: 'Pattern libraries, architectural thoughts, and pragmatic guides for SAP BTP development.',
    url: 'https://nilslutz.de/notes',
  },
}

export default async function NotesPage() {
  const notes = await getNotes()

  return (
    <PageMain className="gap-10">
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-[34px] leading-tight font-semibold tracking-tight">Writing</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Pattern libraries, architectural thoughts, and pragmatic guides.
        </p>
      </header>
      <section>
        <SectionHeading title={`${notes.length} articles`} meta="Date · Title" />
        <NotesList items={notes} withSummary />
      </section>
    </PageMain>
  )
}
