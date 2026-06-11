import { Tag, Page } from '@/features/search/types'

// AND-фильтрация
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

// Динамические теги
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
  const futureTags = [...selectedTags, candidateTag]

  return filterPages(pages, futureTags).length
}

