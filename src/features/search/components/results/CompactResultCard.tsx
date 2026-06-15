import { Page, Tag } from '@/features/search/types'

interface CompactResultCardProps {
  page: Page
  selectedTags: Tag[]
}

export function CompactResultCard({ page, selectedTags }: CompactResultCardProps) {
  const matchedTags =
    page.tags?.filter(pageTag =>
      selectedTags.some(selectedTag => selectedTag.id === pageTag.id)
    ) || []

  return (
    <article className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="font-semibold text-slate-950 dark:text-white line-clamp-2">
        {page.title}
      </h3>

      {page.description && (
        <p className="mt-2 line-clamp-1 text-sm text-slate-600 dark:text-slate-300">
          {page.description}
        </p>
      )}

      {matchedTags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {matchedTags.map(tag => (
            <span
              key={tag.id}
              className="rounded-md bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
            >
              ✓ {tag.name}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}
