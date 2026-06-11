"use client"

import { useState, useEffect } from 'react'
import { Tag, Page } from '@/features/search/types'
// Импортируем логику из Сервиса
import { getAllTags } from '@/features/search/services/tags.service'
import { getPagesWithTags } from '@/features/search/services/pages.service'
import { filterPages, getAvailableTags, getTagResultCount } from '@/features/search/services/search.service'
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

  // 2. Загрузка данных при старте (Effect)
  useEffect(() => {
    async function loadData() {
      const [tags, pages] = await Promise.all([
        getAllTags(),
        getPagesWithTags()
      ])
      setAllTags(tags)
      setAllPages(pages)
    }
    loadData()
  }, [])

  // 3. Обработчики (Handlers)
  const toggleTag = (tag: Tag) => {
    if (selectedTags.find(t => t.id === tag.id)) {
      // Если уже выбран — убираем
      setSelectedTags(prev => prev.filter(t => t.id !== tag.id))
    } else {
      // Если не выбран — добавляем
      setSelectedTags(prev => [...prev, tag])
      setSearchQuery('')
    }
  }

  const undoLastTag = () => {
    setSelectedTags(prev => prev.slice(0, -1))
  }

  // 4. Вычисляемые значения (Derived Data)
  // Используем функции логики из Сервиса
  const filteredPages = filterPages(allPages, selectedTags)
  const availableTags = getAvailableTags(allTags, filteredPages, selectedTags)
  const searchedTags = searchTags(allTags, searchQuery)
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
          onRemove={toggleTag}
          onReset={() => setSelectedTags([])}
          onUndo={undoLastTag}
        />

        {/* Поле ввода (Визуал) */}
        <div className="mb-12 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Начните вводить тег..."
            className="w-full px-6 py-4 rounded-full border-2 border-gray-200 shadow-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all text-lg"
          />
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            🔍
          </div>
        </div>

        {/* Сетка доступных тегов (Component) */}
        <TagsGrid
          tags={
            searchQuery.trim()
              ? searchedTags
              : availableTags
          }
          onSelect={toggleTag}
          count={
            searchQuery.trim()
              ? searchedTags.length
              : availableTags.length
          }
          getCount={getFutureCount}
        />

        {searchQuery.trim() && searchedTags.length === 0 && (
          <div className="text-center py-6">
            <p className="text-gray-500">
              Тег "<span className="font-medium">{searchQuery}</span>" не найден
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
          />
        )}

      </div>
    </main>
  )
}