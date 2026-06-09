import { createClient } from '@supabase/supabase-js'
import { Tag, Page } from '@/types'

// Lazy Initialization (чтобы process.env был доступен)
let clientInstance: ReturnType<typeof createClient> | null = null

function getSupabase() {
  if (!clientInstance) {
    clientInstance = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  }
  return clientInstance
}

// 1. Получаем все теги
export async function getAllTags(): Promise<Tag[]> {
  const { data } = await getSupabase()
    .from('tags')
    .select('*')
    .order('name')
  return data || []
}

// 2. Получаем страницы с их тегами
export async function getPagesWithTags(): Promise<Page[]> {
  const { data } = await getSupabase()
    .from('pages')
    .select(`
      id,
      title,
      description,
      tags ( * )
    `)
  
  return data || []
}

// 3. Логика фильтрации (AND)
// Страница подходит, если у неё есть ВСЕ выбранные теги
export function filterPages(pages: Page[], selectedTags: Tag[]): Page[] {
  if (selectedTags.length === 0) return [] // Canvas mode

  return pages.filter(page => {
    return selectedTags.every(selectedTag =>
      page.tags?.some(pageTag => pageTag.id === selectedTag.id)
    )
  })
}

// 4. Логика Динамических Тегов
// Показываем тег, если он есть хотя бы в одном из отфильтрованных результатов
export function getAvailableTags(allTags: Tag[], filteredPages: Page[], selectedTags: Tag[]): Tag[] {
  // ЕСЛИ НИЧЕГО НЕ ВЫБРАНО: Показываем популярные теги (как в README)
  if (selectedTags.length === 0) {
    return allTags.filter(t => t.is_popular)
  }

  // ЕСЛИ ЕСТЬ ВЫБОР: Показываем только то, что есть в результатах
  return allTags.filter(tag => {
    // Убираем уже выбранные
    if (selectedTags.find(t => t.id === tag.id)) return false
    
    // Проверяем, есть ли этот тег в результатах
    return filteredPages.some(page => 
      page.tags?.some(pageTag => pageTag.id === tag.id)
    )
  })
}