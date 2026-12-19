import Link from 'next/link'
import { openSource } from '@/content/open-source'

export function OpenSourceGrid() {
  return (
    <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
      {openSource.map((project) => {
        const content = (
          <>
            <span className="flex items-baseline justify-between gap-2">
              <span className="group-hover:text-primary font-medium transition-colors">{project.name}</span>
              <span className="text-primary font-mono text-xs">{project.lang}</span>
            </span>
            <span className="text-muted-foreground text-sm leading-normal">{project.description}</span>
          </>
        )
        const className = 'group border-border flex h-full flex-col gap-1 border-b py-4'
        return (
          <li key={project.name}>
            {project.href.startsWith('http') ? (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <Link href={project.href} className={className}>
                {content}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
