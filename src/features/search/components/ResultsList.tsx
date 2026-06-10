import { Page } from '@/features/search/types'

interface ResultsListProps {
  pages: Page[]
}

export function ResultsList({ pages }: ResultsListProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Результаты: {pages.length}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pages.map((page) => (
          <div key={page.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{page.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-3">{page.description}</p>
            
            {/* Теги результата */}
            <div className="flex flex-wrap gap-2">
              {page.tags?.map((t) => (
                <span key={t.id} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {pages.length === 0 && (
        <div className="text-center py-10 text-gray-400">
          Ничего не найдено. Попробуйте убрать тег.
        </div>
      )}
    </div>
  )
}