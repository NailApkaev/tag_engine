'use client'

import { useState } from 'react'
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

interface BottomSheetLayoutProps {
  allTags: Tag[]
  allPages: Page[]
}

export function BottomSheetLayout({ allTags, allPages }: BottomSheetLayoutProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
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
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-slate-900">
      {/* Main content area */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-6xl mx-auto">
          <header className="mb-6 pb-4 border-b border-slate-200 dark:border-slate-700">
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">Tag Engine</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-950 dark:text-white">
              Что вы хотели бы найти?
            </h1>
            {hasStartedSearch && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Выбрано тегов: <span className="font-semibold">{selectedTags.length}</span>
              </p>
            )}
          </header>

          {!hasStartedSearch && (
            <div className="mb-6 flex flex-wrap gap-2">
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
                        setIsDrawerOpen(true)
                      }
                    }}
                    className="rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 shadow-sm transition-colors hover:border-cyan-300 dark:hover:border-cyan-600 hover:text-cyan-700 dark:hover:text-cyan-400"
                  >
                    {example}
                  </button>
                )
              })}
            </div>
          )}

          {hasStartedSearch ? (
            <ResultsArea pages={filteredPages} selectedTags={selectedTags} deadEndSuggestion={deadEndSuggestion} />
          ) : (
            <div className="h-40 flex items-center justify-center text-center">
              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  Нажмите на тег внизу, чтобы начать поиск
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom drawer */}
      <div className={`fixed inset-x-0 bottom-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 shadow-2xl transition-all duration-300 ${
        isDrawerOpen ? 'h-[60vh]' : 'h-24'
      }`}>
        {/* Drag handle */}
        <button
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
          className="w-full px-4 py-3 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors border-b border-slate-200 dark:border-slate-700"
        >
          <div className="w-12 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
        </button>

        {/* Content */}
        <div className={`p-6 overflow-y-auto transition-opacity ${isDrawerOpen ? 'opacity-100' : 'opacity-50'}`}>
          <div className="max-w-6xl mx-auto space-y-4">
            {/* Search input */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Поиск по тегам..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-2 text-sm text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 dark:focus:ring-cyan-900"
            />

            {/* Selected tags */}
            <TagsPanel />

            {deadEndTag && (
              <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-4 text-sm text-red-700 dark:text-red-300">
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
                    className="rounded-md bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/30"
                  >
                    Отмена
                  </button>
                </div>
              </div>
            )}

            {/* Available tags */}
            {searchQuery.trim() || selectedTags.length > 0 ? (
              <div className="pt-4">
                <p className="text-xs font-semibold uppercase text-slate-400 dark:text-slate-500 mb-3">
                  {tagsGridTitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(searchQuery.trim() ? searchedTags : availableTags).slice(0, 12).map(tag => {
                    const resultCount = getFutureCount(tag)
                    const isDeadEnd = resultCount === 0
                    return (
                      <button
                        key={tag.id}
                        onClick={() => selectTag(tag)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          isDeadEnd
                            ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/30'
                            : 'bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/50'
                        }`}
                      >
                        {tag.name} ({isDeadEnd ? '0' : resultCount})
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
