'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Work', href: '/work' },
  { name: 'Writing', href: '/notes' },
  { name: 'About', href: '/about' },
  { name: 'Tools', href: '/tools' },
  { name: 'Contact', href: '/contact' },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] lg:flex-col lg:gap-2.5">
      {navItems.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'hover:text-primary transition-colors',
              active ? 'text-primary font-semibold' : 'text-foreground'
            )}
          >
            {item.name}
          </Link>
        )
      })}
    </nav>
  )
}
