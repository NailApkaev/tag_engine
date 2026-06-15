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
    <div className="mb-6 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => onRemove(tag)}
              title={`Убрать тег ${tag.name}`}
              className="inline-flex max-w-full items-center gap-2 rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              <span className="truncate">{tag.name}</span>
              <span className="text-base leading-none text-slate-300">×</span>
            </button>
          ))}
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            onClick={onUndo}
            title="Отменить последний выбор"
            className="rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            Назад
          </button>

          <button
            onClick={onReset}
            title="Сбросить выбранные теги"
            className="rounded-md border border-red-100 px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:border-red-200 hover:bg-red-50"
          >
            Сбросить
          </button>
        </div>
      </div>
    </div>
  )
}
