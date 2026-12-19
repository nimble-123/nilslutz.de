'use client'

import { useState } from 'react'
import { CaseStudy } from '@/lib/content'
import { cn } from '@/lib/utils'
import { WorkTable } from '@/components/specialized/work-table'

const filters = ['All', 'Open Source', 'Architecture', 'CAP', 'RAP', 'Fiori', 'Integration', 'Tooling']

export function CaseStudyList({ items }: { items: CaseStudy[] }) {
  const [filter, setFilter] = useState('All')

  const filteredItems = filter === 'All' ? items : items.filter((item) => item.tags.includes(filter))

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px]">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              'border-b py-0.5 transition-colors',
              filter === f
                ? 'border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground border-transparent'
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div>
        <div className="border-foreground text-muted-foreground hidden grid-cols-[80px_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.2fr)] gap-x-4 border-b-2 pb-2.5 font-mono text-xs md:grid">
          <span>Year</span>
          <span>Project</span>
          <span>Role</span>
          <span>Stack</span>
        </div>
        <div className="border-foreground border-t-2 md:border-t-0">
          <WorkTable items={filteredItems} withSummary />
        </div>
      </div>
    </div>
  )
}
