import { Page, Tag } from '@/features/search/types'
interface ResultsListProps {
  pages: Page[]
  selectedTags: Tag[]
  deadEndSuggestion: {
    tag: Tag
    resultCount: number
  } | null
}

export function ResultsList({
  pages,
  selectedTags,
  deadEndSuggestion,
}: ResultsListProps) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-base font-semibold text-slate-800">
          Результаты
        </h2>
        <span className="text-sm font-medium text-slate-400">
          {pages.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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


            <article key={page.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <h3 className="mb-2 text-lg font-semibold text-slate-950">{page.title}</h3>
              {page.description && (
                <p className="mb-4 line-clamp-3 text-sm leading-6 text-slate-600">{page.description}</p>
              )}

              {matchedTags.length > 0 && (
                <div>

                  {/* Причины совпадения */}
                  <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                    Подходит потому что:
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {matchedTags.map(tag => (
                      <span
                        key={tag.id}
                        className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100"
                      >
                        ✓ {tag.name}
                      </span>
                    ))}
                  </div>

                  {/* Остальные характеристики */}
                  {otherTags.length > 0 && (
                    <>
                      <p className="mb-2 text-xs font-medium text-slate-400">
                        Также содержит:
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {otherTags.map(tag => (
                          <span
                            key={tag.id}
                            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500"
                          >
                            {tag.name}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                </div>
              )}
            </article>
          )
        })}
      </div>

      {pages.length === 0 && (
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-10 text-center shadow-sm">

          <p className="mb-2 text-lg font-semibold text-slate-800">
            Ничего не найдено
          </p>

          <p className="mb-4 text-sm text-slate-500">
            По текущему набору тегов нет совпадений
          </p>

          {deadEndSuggestion ? (
            <p className="text-sm font-medium text-slate-600">
              Уберите тег &quot;{deadEndSuggestion.tag.name}&quot;, чтобы увидеть {deadEndSuggestion.resultCount} результатов.
            </p>
          ) : (
            <p className="text-sm font-medium text-slate-600">
              Попробуйте убрать последний добавленный тег или изменить набор тегов.
            </p>
          )}

        </div>
      )}
    </section>
  )
}
