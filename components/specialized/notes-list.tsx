import Link from 'next/link'
import type { Note } from '@/lib/content'

export function NotesList({ items, withSummary = false }: { items: Note[]; withSummary?: boolean }) {
  return (
    <ul>
      {items.map((note) => (
        <li key={note.slug}>
          <Link
            href={`/notes/${note.slug}`}
            className="group border-border grid grid-cols-1 items-baseline gap-x-4 gap-y-1 border-b py-3 text-[15px] sm:grid-cols-[120px_minmax(0,1fr)]"
          >
            <time dateTime={note.date} className="text-muted-foreground font-mono text-[13px]">
              {note.date}
            </time>
            <span className="flex flex-col gap-1">
              <span className="group-hover:text-primary transition-colors">{note.title}</span>
              {withSummary && <span className="text-muted-foreground text-sm leading-normal">{note.summary}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
