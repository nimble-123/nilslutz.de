import Link from 'next/link'
import type { CaseStudy } from '@/lib/content'

/** Case studies as an index table: Year · Project · Role · Stack. Optional summary line under each title. */
export function WorkTable({ items, withSummary = false }: { items: CaseStudy[]; withSummary?: boolean }) {
  return (
    <ul>
      {items.map((study) => (
        <li key={study.slug}>
          <Link
            href={`/work/${study.slug}`}
            className="group border-border grid grid-cols-[72px_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 border-b py-3.5 text-[15px] md:grid-cols-[80px_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.2fr)]"
          >
            <span className="text-muted-foreground font-mono text-[13px]">{study.period}</span>
            <span className="flex flex-col gap-1">
              <span className="group-hover:text-primary font-medium transition-colors">{study.title}</span>
              {withSummary && <span className="text-muted-foreground text-sm leading-normal">{study.summary}</span>}
            </span>
            <span className="text-muted-foreground hidden md:block">{study.role}</span>
            <span className="text-muted-foreground hidden font-mono text-xs md:block">
              {study.stack.slice(0, 3).join(' · ')}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
