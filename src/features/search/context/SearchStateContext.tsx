'use client'

import { createContext, useState, ReactNode, useContext, useEffect } from 'react'
import { Tag, Page } from '@/features/search/types'
import { getAllTags } from '@/features/search/services/tags.service'
import { getPagesWithTags } from '@/features/search/services/pages.service'
import { getTagResultCount } from '@/features/search/services/search.service'

interface SearchStateContextType {
  allTags: Tag[]
  allPages: Page[]
  selectedTags: Tag[]
  searchQuery: string
  deadEndTag: Tag | null
  isLoading: boolean
  loadError: string | null
  setSelectedTags: (tags: Tag[]) => void
  setSearchQuery: (query: string) => void
  setDeadEndTag: (tag: Tag | null) => void
  selectTag: (tag: Tag, force?: boolean) => void
  removeTag: (tag: Tag) => void
  undoLastTag: () => void
  resetSearch: () => void
}

export const SearchStateContext = createContext<SearchStateContextType | undefined>(undefined)

export function SearchStateProvider({ children }: { children: ReactNode }) {
  const [allTags, setAllTags] = useState<Tag[]>([])
  const [allPages, setAllPages] = useState<Page[]>([])
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [deadEndTag, setDeadEndTag] = useState<Tag | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  // Load data on mount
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

  // Helper functions
  const selectTag = (tag: Tag, force = false) => {
    if (selectedTags.find(t => t.id === tag.id)) {
      removeTag(tag)
      return
    }

    const resultCount = getTagResultCount(allPages, selectedTags, tag)

    if (!force && resultCount === 0) {
      setDeadEndTag(tag)
      return
    }

    setSelectedTags(prev => [...prev, tag])
    setSearchQuery('')
    setDeadEndTag(null)
  }

  const removeTag = (tag: Tag) => {
    setSelectedTags(prev => prev.filter(t => t.id !== tag.id))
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

  return (
    <SearchStateContext.Provider
      value={{
        allTags,
        allPages,
        selectedTags,
        searchQuery,
        deadEndTag,
        isLoading,
        loadError,
        setSelectedTags,
        setSearchQuery,
        setDeadEndTag,
        selectTag,
        removeTag,
        undoLastTag,
        resetSearch,
      }}
    >
      {children}
    </SearchStateContext.Provider>
  )
}

export function useSearchState() {
  const context = useContext(SearchStateContext)
  if (!context) {
    throw new Error('useSearchState must be used within SearchStateProvider')
  }
  return context
}
