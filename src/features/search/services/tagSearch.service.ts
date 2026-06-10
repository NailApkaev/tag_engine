import { Tag } from '@/features/search/types'

export function searchTags(
  tags: Tag[],
  query: string
): Tag[] {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return []
  }

  return tags.filter(tag =>
    tag.name.toLowerCase().includes(normalizedQuery)
  )
}