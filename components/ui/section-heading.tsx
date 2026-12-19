import { cn } from '@/lib/utils'

export function SectionHeading({
  title,
  meta,
  as: Tag = 'h2',
  className,
}: {
  title: string
  meta?: string
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <div className={cn('border-foreground flex items-baseline justify-between gap-4 border-b-2 pb-2.5', className)}>
      <Tag className="text-[15px] font-semibold">{title}</Tag>
      {meta && <span className="text-muted-foreground hidden font-mono text-xs sm:inline">{meta}</span>}
    </div>
  )
}
