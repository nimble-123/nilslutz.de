import { getNoteBySlug, getNotes } from '@/lib/content'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { format } from 'date-fns'
import { Metadata } from 'next'
import { MDXContent } from '@/components/ui/mdx-content'
import { PageMain } from '@/components/ui/page-main'
import { proseClasses } from '@/components/ui/prose'

export async function generateStaticParams() {
  const posts = await getNotes()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const note = await getNoteBySlug(slug)

  if (!note) {
    return {
      title: 'Note Not Found',
    }
  }

  return {
    title: note.title,
    description: note.summary,
    keywords: note.tags,
    openGraph: {
      title: `${note.title} - Nils Lutz`,
      description: note.summary,
      url: `https://nilslutz.de/notes/${slug}`,
      type: 'article',
      publishedTime: note.date,
      tags: note.tags,
    },
    twitter: {
      card: 'summary',
      title: note.title,
      description: note.summary,
    },
  }
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const note = await getNoteBySlug(slug)

  if (!note) {
    notFound()
  }

  return (
    <PageMain>
      <article className="flex min-w-0 flex-col gap-10">
        <header className="flex max-w-[720px] flex-col gap-3.5">
          <Link href="/notes" className="text-muted-foreground hover:text-primary font-mono text-xs transition-colors">
            ← Writing
          </Link>
          <h1 className="text-[34px] leading-tight font-semibold tracking-tight">{note.title}</h1>
          <p className="text-muted-foreground flex flex-wrap gap-x-3 font-mono text-xs">
            <time dateTime={note.date}>{format(new Date(note.date), 'MMMM d, yyyy')}</time>
            {note.tags?.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </p>
        </header>

        <div className={proseClasses}>
          <MDXContent source={note.content} />
        </div>
      </article>
    </PageMain>
  )
}
