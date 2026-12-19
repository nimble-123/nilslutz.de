import { getCaseStudyBySlug, getCaseStudies } from '@/lib/content'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import { MDXContent } from '@/components/ui/mdx-content'
import { PageMain } from '@/components/ui/page-main'
import { proseClasses } from '@/components/ui/prose'
import { cn } from '@/lib/utils'

export async function generateStaticParams() {
  const posts = await getCaseStudies()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const study = await getCaseStudyBySlug(slug)

  if (!study) {
    return {
      title: 'Case Study Not Found',
    }
  }

  return {
    title: study.title,
    description: study.summary,
    keywords: study.tags,
    openGraph: {
      title: `${study.title} - Nils Lutz`,
      description: study.summary,
      url: `https://nilslutz.de/work/${slug}`,
      type: 'article',
      publishedTime: study.period,
      tags: study.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: study.title,
      description: study.summary,
    },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = await getCaseStudyBySlug(slug)

  if (!study) {
    notFound()
  }

  const all = await getCaseStudies()
  const index = all.findIndex((cs) => cs.slug === slug)
  const previous = index > 0 ? all[index - 1] : undefined
  const next = index >= 0 && index < all.length - 1 ? all[index + 1] : undefined

  const meta = [
    { label: 'Role', value: study.role },
    { label: 'Period', value: study.period },
    { label: 'Stack', value: study.stack.slice(0, 4).join(' · ') },
  ]

  return (
    <PageMain className="gap-12">
      <article className="flex min-w-0 flex-col gap-12">
        <header className="flex max-w-[720px] flex-col gap-3.5">
          <Link href="/work" className="text-muted-foreground hover:text-primary font-mono text-xs transition-colors">
            ← Work
          </Link>
          <h1 className="text-[34px] leading-tight font-semibold tracking-tight">{study.title}</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">{study.summary}</p>
        </header>

        <section aria-label="Project facts">
          <dl className="border-t-foreground border-b-border grid grid-cols-2 border-t-2 border-b md:grid-cols-4">
            {meta.map((item, i) => (
              <div
                key={item.label}
                className={cn(
                  'border-border flex flex-col gap-1 py-3.5 pr-4',
                  i > 0 && 'md:border-l md:pl-4',
                  i % 2 === 1 && 'border-l pl-4'
                )}
              >
                <dt className="text-muted-foreground font-mono text-xs">{item.label}</dt>
                <dd className="text-[15px]">{item.value}</dd>
              </div>
            ))}
            <div className="border-border flex flex-col gap-1 border-l py-3.5 pl-4">
              <dt className="text-muted-foreground font-mono text-xs">Source</dt>
              <dd className="flex flex-wrap gap-x-3 text-[15px]">
                {study.links?.github && (
                  <a
                    href={study.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    GitHub ↗
                  </a>
                )}
                {study.links?.demo && (
                  <a
                    href={study.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Demo ↗
                  </a>
                )}
                {!study.links?.github && !study.links?.demo && <span className="text-muted-foreground">Internal</span>}
              </dd>
            </div>
          </dl>

          {study.metrics && study.metrics.length > 0 && (
            <ul className="border-border grid grid-cols-1 border-b sm:grid-cols-2 md:grid-cols-3">
              {study.metrics.map((metric) => (
                <li key={metric} className="py-4 pr-4 text-lg font-medium tracking-tight">
                  {metric}
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className={proseClasses}>
          <MDXContent source={study.content} />
        </div>
      </article>

      {(previous || next) && (
        <nav
          aria-label="More case studies"
          className="border-foreground flex justify-between gap-4 border-t-2 pt-4 text-[15px]"
        >
          {previous ? (
            <Link href={`/work/${previous.slug}`} className="hover:text-primary flex flex-col gap-0.5">
              <span className="text-muted-foreground font-mono text-xs">Previous</span>
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/work/${next.slug}`} className="hover:text-primary flex flex-col gap-0.5 text-right">
              <span className="text-muted-foreground font-mono text-xs">Next</span>
              {next.title}
            </Link>
          )}
        </nav>
      )}
    </PageMain>
  )
}
