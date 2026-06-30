'use client'

import { Page, Tag } from '@/features/search/types'
import Image from 'next/image'
import { useState } from 'react'

interface ExpandableResultCardProps {
  page: Page
  selectedTags: Tag[]
}

export function ExpandableResultCard({ page, selectedTags }: ExpandableResultCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  const matchedTags =
    page.tags?.filter(pageTag =>
      selectedTags.some(selectedTag => selectedTag.id === pageTag.id)
    ) || []

  const otherTags =
    page.tags?.filter(pageTag =>
      !selectedTags.some(selectedTag => selectedTag.id === pageTag.id)
    ) || []

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-cyan-300 text-left w-full"
      >
        <h3 className="font-semibold text-slate-950 line-clamp-2">
          {page.title}
        </h3>

        {page.description && (
          <p className="mt-2 line-clamp-1 text-sm text-slate-600">
            {page.description}
          </p>
        )}

        {matchedTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {matchedTags.map(tag => (
              <span
                key={tag.id}
                className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700"
              >
                ✓ {tag.name}
              </span>
            ))}
          </div>
        )}

        {otherTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {otherTags.map(tag => (
              <span
                key={tag.id}
                className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal content */}
          <div className="flex items-end sm:items-center justify-center min-h-full p-4">
            <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal body */}
              <div className="p-6">
                {page.image_url && (
                  <div className="relative mb-6 h-64 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-lg overflow-hidden">
                    <Image
                      src={page.image_url}
                      alt={page.title}
                      fill
                      unoptimized
                      sizes="(min-width: 640px) 42rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <h2 className="text-2xl font-bold text-slate-950">
                  {page.title}
                </h2>

                {page.description && (
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    {page.description}
                  </p>
                )}

                {page.content && (
                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <div className="text-sm leading-7 text-slate-700 whitespace-pre-line">
                      {page.content}
                    </div>
                  </div>
                )}

                {matchedTags.length > 0 && (
                  <div className="mt-6">
                    <p className="text-sm font-semibold uppercase text-slate-400 mb-3">
                      Подходит потому что:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {matchedTags.map(tag => (
                        <span
                          key={tag.id}
                          className="rounded-md bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700"
                        >
                          ✓ {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {otherTags.length > 0 && (
                  <div className="mt-6">
                    <p className="text-sm font-medium text-slate-400 mb-3">
                      Также содержит:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {otherTags.map(tag => (
                        <span
                          key={tag.id}
                          className="rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-500"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {page.url && (
                  <a
                    href={page.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block px-4 py-2 bg-cyan-600 text-white font-medium rounded-lg hover:bg-cyan-700 transition-colors"
                  >
                    Автор статьи →
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
