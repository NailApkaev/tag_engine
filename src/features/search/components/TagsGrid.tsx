import { Tag } from '@/features/search/types'

interface TagsGridProps {
  tags: Tag[]
  onSelect: (tag: Tag) => void
  count: number
  getCount: (tag: Tag) => number
  isSearchMode?: boolean
}

export function TagsGrid({
  tags,
  onSelect,
  count,
  getCount,
  isSearchMode = false,
}: TagsGridProps) {
  return (
    <div className="mb-12">
      <div className="flex justify-between items-end mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          {isSearchMode ? "Найденные канонические теги:" : "Популярные теги:"}
        </h2>
        <span className="text-sm font-normal text-gray-400">
          ({count} доступно)
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {tags.map((tag) => {
          const resultCount = getCount(tag)
          const isDeadEnd = resultCount === 0

          return (
            <button
              key={tag.id}
              onClick={() => onSelect(tag)}
              title={isDeadEnd ? '0 совпадений' : `Останется результатов: ${resultCount}`}
              className={[
                'px-4 py-3 bg-white border rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 text-center group',
                isDeadEnd
                  ? 'border-red-200 hover:border-red-400'
                  : 'border-gray-200 hover:border-blue-400',
              ].join(' ')}
            >
              <div className="flex flex-col items-center">
                <span className={[
                  'font-medium',
                  isDeadEnd
                    ? 'text-red-700 group-hover:text-red-800'
                    : 'text-gray-700 group-hover:text-blue-600',
                ].join(' ')}
                >
                  {tag.name}
                </span>

                <span className={[
                  'text-xs mt-1',
                  isDeadEnd ? 'text-red-500' : 'text-gray-400',
                ].join(' ')}
                >
                  {isDeadEnd ? '0 совпадений' : `${resultCount} результатов`}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
