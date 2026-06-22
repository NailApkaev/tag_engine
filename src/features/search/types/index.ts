export interface Tag {
  id: string
  name: string
  slug: string
  is_popular: boolean
  aliases?: string[] | null
}

export interface Page {
  id: string
  title: string
  description: string | null
  content?: string | null
  url?: string | null
  image_url?: string | null
  tags?: Tag[]
}
