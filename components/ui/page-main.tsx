import { cn } from '@/lib/utils'

export function PageMain({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <main className={cn('flex w-full max-w-5xl min-w-0 flex-col gap-14 px-6 py-10 md:px-14 md:py-12', className)}>
      {children}
    </main>
  )
}
