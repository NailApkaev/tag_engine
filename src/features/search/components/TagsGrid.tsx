import { Tag } from '@/features/search/types'

interface TagsGridProps {
  tags: Tag[]
  onSelect: (tag: Tag) => void
  count: number
  getCount: (tag: Tag) => number
  title: string
}

export function TagsGrid({
  tags,
  onSelect,
  count,
  getCount,
  title,
}: TagsGridProps) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-base font-semibold text-slate-800">
          {title}
        </h2>
        <span className="shrink-0 text-sm font-medium text-slate-400">
          {count} доступно
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tags.map((tag) => {
          const resultCount = getCount(tag)
          const isDeadEnd = resultCount === 0

          return (
            <button
              key={tag.id}
              onClick={() => onSelect(tag)}
              title={isDeadEnd ? '0 совпадений' : `Останется результатов: ${resultCount}`}
              className={[
                'group min-h-24 rounded-lg border bg-white p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-4',
                isDeadEnd
                  ? 'border-red-200 hover:border-red-300 focus:ring-red-100'
                  : 'border-slate-200 hover:border-cyan-300 focus:ring-cyan-100',
              ].join(' ')}
            >
              <div className="flex h-full flex-col justify-between gap-3">
                <span className={[
                  'line-clamp-2 text-sm font-semibold',
                  isDeadEnd
                    ? 'text-red-700'
                    : 'text-slate-800 group-hover:text-cyan-700',
                ].join(' ')}
                >
                  {tag.name}
                </span>

                <span className={[
                  'text-xs font-medium',
                  isDeadEnd ? 'text-red-500' : 'text-slate-400',
                ].join(' ')}
                >
                  {isDeadEnd ? '0 совпадений' : `${resultCount} результатов`}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
