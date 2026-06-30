'use client'

import { Page, Tag } from '@/features/search/types'
import Image from 'next/image'
import { useState } from 'react'

interface FullResultCardProps {
  page: Page
  selectedTags: Tag[]
}

export function FullResultCard({ page, selectedTags }: FullResultCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const matchedTags =
    page.tags?.filter(pageTag =>
      selectedTags.some(selectedTag => selectedTag.id === pageTag.id)
    ) || []

  const otherTags =
    page.tags?.filter(pageTag =>
      !selectedTags.some(selectedTag => selectedTag.id === pageTag.id)
    ) || []

  return (
    <article className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm overflow-hidden transition-shadow hover:shadow-md">
      {page.image_url && (
        <div className="relative h-48 w-full bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-slate-700 dark:to-slate-600 overflow-hidden">
          <Image
            src={page.image_url}
            alt={page.title}
            fill
            unoptimized
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
          {page.title}
        </h3>

        {page.description && (
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {page.description}
          </p>
        )}

        {matchedTags.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase text-slate-400 dark:text-slate-500 mb-2">
              Подходит потому что:
            </p>
            <div className="flex flex-wrap gap-2">
              {matchedTags.map(tag => (
                <span
                  key={tag.id}
                  className="rounded-md bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  ✓ {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {otherTags.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-2">
              Также содержит:
            </p>
            <div className="flex flex-wrap gap-2">
              {otherTags.map(tag => (
                <span
                  key={tag.id}
                  className="rounded-md bg-slate-100 dark:bg-slate-700 px-2.5 py-1 text-xs font-medium text-slate-500 dark:text-slate-400"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {page.content && (
          <button
            type="button"
            onClick={() => setIsExpanded((current) => !current)}
            className="mt-4 text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300"
          >
            {isExpanded ? 'Скрыть' : 'Подробнее'}
          </button>
        )}

        {isExpanded && page.content && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <div className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">
              {page.content}
            </div>
          </div>
        )}

        {page.url && (
          <a
            href={page.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300"
          >
            Автор статьи →
          </a>
        )}

      </div>
    </article>
  )
}
