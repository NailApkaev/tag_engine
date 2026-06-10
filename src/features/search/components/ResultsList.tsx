import { Page, Tag } from '@/features/search/types'
interface ResultsListProps {
  pages: Page[]
  selectedTags: Tag[]
}

export function ResultsList({
  pages,
  selectedTags,
}: ResultsListProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Результаты: {pages.length}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pages.map((page) => {

          const matchedTags =
            page.tags?.filter(pageTag =>
              selectedTags.some(
                selectedTag => selectedTag.id === pageTag.id
              )
            ) || []

          const otherTags =
            page.tags?.filter(pageTag =>
              !selectedTags.some(
                selectedTag => selectedTag.id === pageTag.id
              )
            ) || []

          return (


            <div key={page.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{page.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{page.description}</p>

              {matchedTags.length > 0 && (
                <div className="mb-4">

                  {/* Причины совпадения */}
                  <p className="text-sm text-gray-500 mb-2">
                    Подходит потому что:
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {matchedTags.map(tag => (
                      <span
                        key={tag.id}
                        className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded"
                      >
                        ✓ {tag.name}
                      </span>
                    ))}
                  </div>

                  {/* Остальные характеристики */}
                  {otherTags.length > 0 && (
                    <>
                      <p className="text-xs text-gray-400 mb-1">
                        Также содержит:
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {otherTags.map(tag => (
                          <span
                            key={tag.id}
                            className="text-xs px-2 py-1 bg-gray-100 text-gray-500 rounded"
                          >
                            {tag.name}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                </div>
              )}
            </div>
          )
        })}
      </div>

      {pages.length === 0 && (
        <div className="text-center py-10 text-gray-500">

          <p className="text-lg font-medium mb-2">
            Ничего не найдено
          </p>

          <p className="text-sm text-gray-400 mb-4">
            По текущему набору тегов нет совпадений
          </p>

          <p className="text-sm text-gray-500">
            Попробуйте:
          </p>

          <ul className="text-sm text-gray-400 mt-2 space-y-1">
            <li>• убрать последний добавленный тег</li>
            <li>• или изменить набор тегов</li>
          </ul>

        </div>
      )}
    </div>
  )
}