import { supabase } from '@/lib/supabaseClient'
import { Page } from '@/features/search/types'

export async function getPagesWithTags(): Promise<Page[]> {
  const { data, error } = await supabase
    .from('pages')
    .select(`
      id,
      title,
      description,
      content,
      url,
      image_url,
      tags (*)
    `)

  if (error) {
    console.error('Ошибка загрузки страниц:', error)
    throw new Error('Не удалось загрузить страницы')
  }

  return data || []
}
