import { supabase } from '@/lib/supabaseClient'
import { Tag } from '@/features/search/types'

export async function getAllTags(): Promise<Tag[]> {
  const { data, error } = await supabase
    .from('tags')
    .select('*')
    .order('name')

  if (error) {
    console.error('Ошибка загрузки тегов:', error)
    throw new Error('Не удалось загрузить канонические теги')
  }

  return data || []
}
