import { Tag, Page } from '@/features/search/types'

export interface DeadEndSuggestion {
  tag: Tag
  resultCount: number
}

// AND-фильтрация: результат должен содержать все выбранные канонические теги.
export function filterPages(
  pages: Page[],
  selectedTags: Tag[]
): Page[] {
  if (selectedTags.length === 0) {
    return []
  }

  return pages.filter(page =>
    selectedTags.every(selectedTag =>
      page.tags?.some(pageTag => pageTag.id === selectedTag.id)
    )
  )
}

// Динамические теги: в визуальном списке остаются только теги,
// которые способны уточнить текущую выборку.
export function getAvailableTags(
  allTags: Tag[],
  filteredPages: Page[],
  selectedTags: Tag[]
): Tag[] {

  if (selectedTags.length === 0) {
    return allTags.filter(tag => tag.is_popular)
  }

  return allTags.filter(tag => {

    if (selectedTags.some(t => t.id === tag.id)) {
      return false
    }

    return filteredPages.some(page =>
      page.tags?.some(pageTag => pageTag.id === tag.id)
    )
  })
}

export function getTagResultCount(
  pages: Page[],
  selectedTags: Tag[],
  candidateTag: Tag
): number {
  if (selectedTags.some(tag => tag.id === candidateTag.id)) {
    return filterPages(pages, selectedTags).length
  }

  const futureTags = [...selectedTags, candidateTag]

  return filterPages(pages, futureTags).length
}

export function getDeadEndSuggestion(
  pages: Page[],
  selectedTags: Tag[]
): DeadEndSuggestion | null {
  if (selectedTags.length === 0) {
    return null
  }

  const suggestions = selectedTags
    .map(tag => {
      const resultCount = filterPages(
        pages,
        selectedTags.filter(selectedTag => selectedTag.id !== tag.id)
      ).length

      return {
        tag,
        resultCount,
      }
    })
    .filter(suggestion => suggestion.resultCount > 0)
    .sort((a, b) => b.resultCount - a.resultCount)

  return suggestions[0] || null
}
