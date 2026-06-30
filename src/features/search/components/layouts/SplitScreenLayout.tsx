'use client'

import { Tag, Page } from '@/features/search/types'
import { TagsPanel } from '@/features/search/components/TagsPanel'
import { ResultsArea } from '@/features/search/components/ResultsArea'
import { useSearchState } from '@/features/search/context/SearchStateContext'
import {
  filterPages,
  getAvailableTags,
  getDeadEndSuggestion,
  getTagResultCount,
} from '@/features/search/services/search.service'
import { searchTags } from '@/features/search/services/tagSearch.service'

interface SplitScreenLayoutProps {
  allTags: Tag[]
  allPages: Page[]
}

export function SplitScreenLayout({ allTags, allPages }: SplitScreenLayoutProps) {
  const { selectedTags, searchQuery, setSearchQuery, selectTag, setDeadEndTag, deadEndTag } = useSearchState()

  const filteredPages = filterPages(allPages, selectedTags)
  const availableTags = getAvailableTags(allTags, filteredPages, selectedTags)
  const searchedTags = searchTags(allTags, searchQuery).filter(
    tag => !selectedTags.some(selectedTag => selectedTag.id === tag.id)
  )
  const deadEndSuggestion = getDeadEndSuggestion(allPages, selectedTags)
  const hasStartedSearch = selectedTags.length > 0
  const exampleQueries = allTags
    .filter(tag => tag.is_popular)
    .slice(0, 3)
    .map(tag => tag.name)
  const tagsGridTitle = searchQuery.trim()
    ? 'Найденные канонические теги:'
    : selectedTags.length > 0
      ? 'Уточните поиск:'
      : 'Популярные теги:'
  const getFutureCount = (tag: Tag) =>
    getTagResultCount(allPages, selectedTags, tag)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchedTags.length > 0) {
      selectTag(searchedTags[0])
    }
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setDeadEndTag(null)

    // Auto-select if exact match (case-insensitive) AND has results
    if (value.trim()) {
      const exactMatch = allTags.find(
        tag => tag.name.toLowerCase() === value.trim().toLowerCase()
      )
      if (exactMatch && !selectedTags.find(t => t.id === exactMatch.id)) {
        const resultCount = getTagResultCount(allPages, selectedTags, exactMatch)
        // Only auto-select if tag has results (> 0)
        if (resultCount > 0) {
          setTimeout(() => selectTag(exactMatch, true), 100)
        }
      }
    }
  }

  return (
    <div className="flex gap-6 min-h-screen bg-slate-50">
      {/* Left sidebar - sticky */}
      <aside className="w-80 sticky top-0 h-screen overflow-y-auto bg-white border-r border-slate-200 p-6 space-y-6">
        <div>
          <h2 className="text-sm font-semibold uppercase text-slate-400 mb-4">Поиск</h2>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Введите тег..."
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
          />
        </div>

        {!hasStartedSearch && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-slate-400">Примеры:</p>
            <div className="space-y-2">
              {exampleQueries.map(example => {
                const matchingTag = allTags.find(
                  tag => tag.name.toLowerCase() === example.toLowerCase()
                )
                return (
                  <button
                    key={example}
                    onClick={() => {
                      if (matchingTag) {
                        selectTag(matchingTag, true)
                      } else {
                        setSearchQuery(example)
                        setDeadEndTag(null)
                      }
                    }}
                    className="w-full text-left text-sm px-3 py-2 rounded-md bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    {example}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <TagsPanel />

        {searchQuery.trim() || selectedTags.length > 0 ? (
          <div className="pt-4 border-t border-slate-200">
            <p className="text-xs font-semibold uppercase text-slate-400 mb-3">
              {tagsGridTitle}
            </p>
            <div className="space-y-2">
              {(searchQuery.trim() ? searchedTags : availableTags).slice(0, 10).map(tag => {
                const resultCount = getFutureCount(tag)
                const isDeadEnd = resultCount === 0
                return (
                  <button
                    key={tag.id}
                    onClick={() => selectTag(tag)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isDeadEnd
                        ? 'bg-red-50 text-red-700 hover:bg-red-100'
                        : 'bg-slate-50 text-slate-600 hover:bg-cyan-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{tag.name}</span>
                      <span className="text-xs opacity-75">
                        {isDeadEnd ? '0' : resultCount}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        {deadEndTag && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <p className="font-semibold">0 совпадений</p>
            <p className="mt-1">
              Тег &quot;{deadEndTag.name}&quot; не оставит результатов с текущими условиями.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => selectTag(deadEndTag, true)}
                className="rounded-md bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
              >
                Добавить все равно
              </button>
              <button
                onClick={() => setDeadEndTag(null)}
                className="rounded-md bg-white px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-100"
              >
                Отмена
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Right content */}
      <main className="flex-1 p-6">
        {hasStartedSearch ? (
          <ResultsArea pages={filteredPages} selectedTags={selectedTags} deadEndSuggestion={deadEndSuggestion} />
        ) : (
          <div className="h-full flex items-center justify-center text-center">
            <div>
              <p className="text-xl font-semibold text-slate-600 mb-2">
                Что вы хотели бы найти?
              </p>
              <p className="text-sm text-slate-500">
                Выберите теги слева, чтобы начать поиск
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
