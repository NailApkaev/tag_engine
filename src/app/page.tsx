"use client"

import { LayoutProvider } from '@/features/search/context/LayoutContext'
import { SearchStateProvider, useSearchState } from '@/features/search/context/SearchStateContext'
import { SplitScreenLayout } from '@/features/search/components/layouts/SplitScreenLayout'

function HomeContent() {
  const { allTags, allPages, isLoading, loadError } = useSearchState()

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Загружаем пространство вариантов...</p>
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-6">
        <div className="max-w-md text-center">
          <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-6">
            <p className="text-lg font-semibold text-red-700 dark:text-red-300 mb-2">Ошибка загрузки</p>
            <p className="text-sm text-red-600 dark:text-red-400">{loadError}</p>
            <p className="text-xs text-red-500 dark:text-red-400 mt-4">
              Проверьте переменные окружения и доступность таблиц Supabase.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <SplitScreenLayout allTags={allTags} allPages={allPages} />
    </div>
  )
}

function Home() {
  return (
    <LayoutProvider>
      <SearchStateProvider>
        <HomeContent />
      </SearchStateProvider>
    </LayoutProvider>
  )
}

export default Home
