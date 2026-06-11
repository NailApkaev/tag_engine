import { Tag } from '@/features/search/types'

interface TagsGridProps {
  tags: Tag[]
  onSelect: (tag: Tag) => void
  count: number
  getCount: (tag: Tag) => number
}

export function TagsGrid({
  tags,
  onSelect,
  count,
  getCount,
}: TagsGridProps) {
  return (
    <div className="mb-12">
      <div className="flex justify-between items-end mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          {count > 0 ? "Уточните поиск:" : "Примеры поиска:"}
        </h2>
        <span className="text-sm font-normal text-gray-400">
          ({count} доступно)
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {tags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => onSelect(tag)}
            className="px-4 py-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-blue-400 hover:-translate-y-1 transition-all duration-200 text-center group"
          >
            <div className="flex flex-col items-center">
              <span className="font-medium text-gray-700 group-hover:text-blue-600">
                {tag.name}
              </span>

              <span className="text-xs text-gray-400 mt-1">
                {getCount(tag)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}