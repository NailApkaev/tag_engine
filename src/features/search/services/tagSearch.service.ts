import { Tag } from '@/features/search/types'

function normalize(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
}

function getSearchTerms(tag: Tag): string[] {
  const normalizedName = normalize(tag.name)
  const normalizedSlug = normalize(tag.slug.replace(/-/g, ' '))
  const aliases = tag.aliases?.map(normalize) || []

  return [
    normalizedName,
    normalizedSlug,
    ...aliases,
  ].filter(Boolean)
}

export function searchTags(
  tags: Tag[],
  query: string
): Tag[] {
  const normalizedQuery = normalize(query)

  if (!normalizedQuery) {
    return []
  }

  const queryWords = normalizedQuery.split(' ')

  return tags.filter(tag =>
    getSearchTerms(tag).some(term =>
      term.includes(normalizedQuery) ||
      normalizedQuery.includes(term) ||
      queryWords.some(word => term === word)
    )
  )
}
