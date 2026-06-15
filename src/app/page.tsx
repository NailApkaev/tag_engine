"use client"

import { useState, useEffect } from 'react'
import { Tag, Page } from '@/features/search/types'
// Импортируем логику из Сервиса
import { getAllTags } from '@/features/search/services/tags.service'
import { getPagesWithTags } from '@/features/search/services/pages.service'
import {
  filterPages,
  getAvailableTags,
  getDeadEndSuggestion,
  getTagResultCount,
} from '@/features/search/services/search.service'
import { ActiveTags } from '@/features/search/components/ActiveTags'
import { TagsGrid } from '@/features/search/components/TagsGrid'
import { ResultsList } from '@/features/search/components/ResultsList'
import { searchTags } from '@/features/search/services/tagSearch.service'

export default function Home() {
  // 1. Состояние (State)
  const [allTags, setAllTags] = useState<Tag[]>([])
  const [allPages, setAllPages] = useState<Page[]>([])
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [deadEndTag, setDeadEndTag] = useState<Tag | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  // 2. Загрузка данных при старте (Effect)
  useEffect(() => {
    async function loadData() {
      try {
        const [tags, pages] = await Promise.all([
          getAllTags(),
          getPagesWithTags()
        ])
        setAllTags(tags)
        setAllPages(pages)
        setLoadError(null)
      } catch (error) {
        setLoadError(
          error instanceof Error
            ? error.message
            : 'Не удалось загрузить данные'
        )
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  // 3. Обработчики (Handlers)
  const removeTag = (tag: Tag) => {
    setSelectedTags(prev => prev.filter(t => t.id !== tag.id))
    setDeadEndTag(null)
  }

  const selectTag = (tag: Tag, force = false) => {
    if (selectedTags.find(t => t.id === tag.id)) {
      removeTag(tag)
      return
    }

    if (!force && getTagResultCount(allPages, selectedTags, tag) === 0) {
      setDeadEndTag(tag)
      return
    }

    setSelectedTags(prev => [...prev, tag])
    setSearchQuery('')
    setDeadEndTag(null)
  }

  const undoLastTag = () => {
    setSelectedTags(prev => prev.slice(0, -1))
    setDeadEndTag(null)
  }

  const resetSearch = () => {
    setSelectedTags([])
    setDeadEndTag(null)
  }

  // 4. Вычисляемые значения (Derived Data)
  // Используем функции логики из Сервиса
  const filteredPages = filterPages(allPages, selectedTags)
  const availableTags = getAvailableTags(allTags, filteredPages, selectedTags)
  const searchedTags = searchTags(allTags, searchQuery).filter(
    tag => !selectedTags.some(selectedTag => selectedTag.id === tag.id)
  )
  const deadEndSuggestion = getDeadEndSuggestion(allPages, selectedTags)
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
    getTagResultCount(
      allPages,
      selectedTags,
      tag
    )


  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center">
      <div className="w-full max-w-4xl px-4 py-12">

        {/* Заголовок */}
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-4">
          Что вы хотели бы найти?
        </h1>

        {/* Активные теги (Component) */}
        <ActiveTags
          tags={selectedTags}
          onRemove={removeTag}
          onReset={resetSearch}
          onUndo={undoLastTag}
        />

        {selectedTags.length === 0 && (
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {exampleQueries.map(example => (
              <button
                key={example}
                onClick={() => {
                  setSearchQuery(example)
                  setDeadEndTag(null)
                }}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 shadow-sm transition-colors hover:border-blue-400 hover:text-blue-600"
              >
                {example}
              </button>
            ))}
          </div>
        )}

        {/* Поле ввода (Визуал) */}
        <div className="mb-6 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setDeadEndTag(null)
            }}
            placeholder="Опишите, что хотите найти..."
            className="w-full px-6 py-4 rounded-full border-2 border-gray-200 shadow-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all text-lg"
          />
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            🔍
          </div>
        </div>

        {deadEndTag && (
          <div className="mb-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center">
            <p className="text-sm font-medium text-red-700">
              Тег &quot;{deadEndTag.name}&quot; даст 0 совпадений в текущем контексте.
            </p>
            <div className="mt-3 flex justify-center gap-3">
              <button
                onClick={() => selectTag(deadEndTag, true)}
                className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
              >
                Добавить все равно
              </button>
              <button
                onClick={() => setDeadEndTag(null)}
                className="rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-600 ring-1 ring-gray-200 transition-colors hover:text-gray-900"
              >
                Отмена
              </button>
            </div>
          </div>
        )}

        {/* Сетка доступных тегов (Component) */}
        {isLoading ? (
          <div className="mb-12 text-center text-sm text-gray-400">
            Загружаем пространство вариантов...
          </div>
        ) : loadError ? (
          <div className="mb-12 rounded-lg border border-red-200 bg-red-50 px-4 py-6 text-center">
            <p className="text-sm font-medium text-red-700">
              {loadError}
            </p>
            <p className="mt-2 text-xs text-red-500">
              Проверьте переменные окружения и доступность таблиц Supabase.
            </p>
          </div>
        ) : allTags.length === 0 ? (
          <div className="mb-12 rounded-lg border border-gray-200 bg-white px-4 py-6 text-center text-sm text-gray-500">
            В базе пока нет канонических тегов.
          </div>
        ) : (
          <TagsGrid
            tags={
              searchQuery.trim()
                ? searchedTags
                : availableTags
            }
            onSelect={selectTag}
            count={
              searchQuery.trim()
                ? searchedTags.length
                : availableTags.length
            }
            getCount={getFutureCount}
            title={tagsGridTitle}
          />
        )}

        {searchQuery.trim() && searchedTags.length === 0 && (
          <div className="text-center py-6">
            <p className="text-gray-500">
              Тег &quot;<span className="font-medium">{searchQuery}</span>&quot; не найден
            </p>

            <p className="text-sm text-gray-400 mt-2">
              Попробуйте другой вариант поиска
            </p>
          </div>
        )}

        {/* Результаты показываем только после начала поиска */}
        {selectedTags.length > 0 && (
          <ResultsList
            pages={filteredPages}
            selectedTags={selectedTags}
            deadEndSuggestion={deadEndSuggestion}
          />
        )}

      </div>
    </main>
  )
}
