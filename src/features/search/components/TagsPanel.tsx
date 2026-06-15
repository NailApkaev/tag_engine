'use client'

import { useSearchState } from '@/features/search/context/SearchStateContext'

export function TagsPanel() {
  const { selectedTags, removeTag, undoLastTag, resetSearch } = useSearchState()

  return (
    <div className="space-y-4">
      {selectedTags.length > 0 && (
        <>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Выбранные теги ({selectedTags.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedTags.map(tag => (
                <button
                  key={tag.id}
                  onClick={() => removeTag(tag)}
                  className="inline-flex items-center gap-1 rounded-md bg-cyan-100 px-3 py-1.5 text-sm font-medium text-cyan-700 hover:bg-cyan-200 transition-colors"
                >
                  {tag.name}
                  <span className="text-xs">✕</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            {selectedTags.length > 1 && (
              <button
                onClick={undoLastTag}
                className="flex-1 rounded-md bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700 hover:bg-amber-100 transition-colors"
              >
                ↶ Отменить
              </button>
            )}
            <button
              onClick={resetSearch}
              className="flex-1 rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Сбросить
            </button>
          </div>
        </>
      )}
    </div>
  )
}
