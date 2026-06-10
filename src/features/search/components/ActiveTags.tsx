import { Tag } from '@/features/search/types'

interface ActiveTagsProps {
  tags: Tag[]
  onRemove: (tag: Tag) => void
  onReset: () => void
  onUndo: () => void
}

export function ActiveTags({
  tags,
  onRemove,
  onReset,
  onUndo,
}: ActiveTagsProps) {
  if (tags.length === 0) return null

  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in-down">
      {tags.map((tag) => (
        <button
          key={tag.id}
          onClick={() => onRemove(tag)}
          className="px-4 py-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          {tag.name}
          <span className="text-lg leading-none">×</span>
        </button>
      ))}
      <div className="flex gap-3">
        <button
          onClick={onUndo}
          className="px-4 py-2 text-gray-500 hover:text-blue-600 transition-colors text-sm underline"
        >
          ↶ Назад
        </button>

        <button
          onClick={onReset}
          className="px-4 py-2 text-gray-500 hover:text-red-500 transition-colors text-sm underline"
        >
          Сбросить
        </button>
      </div>
    </div>
  )
}