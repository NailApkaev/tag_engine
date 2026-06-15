import { Page, Tag } from '@/features/search/types'
import { useLayout } from '@/features/search/context/LayoutContext'
import { CompactResultCard } from './results/CompactResultCard'
import { FullResultCard } from './results/FullResultCard'
import { ExpandableResultCard } from './results/ExpandableResultCard'

interface ResultsAreaProps {
  pages: Page[]
  selectedTags: Tag[]
  deadEndSuggestion: {
    tag: Tag
    resultCount: number
  } | null
}

export function ResultsArea({ pages, selectedTags, deadEndSuggestion }: ResultsAreaProps) {
  const { resultStyle } = useLayout()

  const CardComponent = {
    compact: CompactResultCard,
    full: FullResultCard,
    expandable: ExpandableResultCard,
  }[resultStyle]

  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-base font-semibold text-slate-800">
          Результаты
        </h2>
        <span className="text-sm font-medium text-slate-400">
          {pages.length}
        </span>
      </div>

      <div className="grid gap-4 grid-cols-1">
        {pages.map((page) => (
          <CardComponent key={page.id} page={page} selectedTags={selectedTags} />
        ))}
      </div>

      {pages.length === 0 && (
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center shadow-sm">
          <p className="mb-2 text-lg font-semibold text-slate-800">
            Ничего не найдено
          </p>

          <p className="mb-4 text-sm text-slate-500">
            По текущему набору тегов нет совпадений
          </p>

          {deadEndSuggestion ? (
            <p className="text-sm font-medium text-slate-600">
              Уберите тег &quot;{deadEndSuggestion.tag.name}&quot;, чтобы увидеть {deadEndSuggestion.resultCount} результатов.
            </p>
          ) : (
            <p className="text-sm font-medium text-slate-600">
              Попробуйте убрать последний добавленный тег или изменить набор тегов.
            </p>
          )}
        </div>
      )}
    </section>
  )
}
