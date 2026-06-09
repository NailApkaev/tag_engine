export interface Tag {
  id: string
  name: string
  slug: string
  is_popular: boolean
}

export interface Page {
  id: string
  title: string
  description: string
  tags?: Tag[] // Вложенные теги
}