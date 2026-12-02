'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, type Ref } from 'react'
import {
  ALL_BLOG_FILTERS,
  blogFilterQuery,
  getBlogFilterView,
  parseBlogFilters,
  selectBlogTopic,
  type BlogFilters as FilterState,
} from '@/lib/blog-filters'
import type { BlogListingArticle } from '@/lib/blog-listing-data'
import BlogArticleGrid from './BlogArticleGrid'

function FilterButton({ label, count, active, onClick, buttonRef }: {
  label: string
  count: number
  active: boolean
  onClick: () => void
  buttonRef?: Ref<HTMLButtonElement>
}) {
  const colors = active
    ? 'bg-green-700 text-white focus-visible:outline-white'
    : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-700 focus-visible:outline-green-700'

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-pressed={active}
      aria-controls="blog-results"
      className={`grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm font-medium leading-5 focus-visible:outline-2 -outline-offset-4 lg:min-h-9 ${colors}`}
      onClick={onClick}
    >
      <span>{label}</span>{' '}
      <span className="text-xs tabular-nums">({count})</span>
    </button>
  )
}

function replaceFilters(filters: FilterState) {
  const query = blogFilterQuery(filters)
  window.history.replaceState(null, '', query ? `/blog?${query}` : '/blog')
}

export function BlogListing({
  articles,
  filters = ALL_BLOG_FILTERS,
  onFiltersChange,
}: {
  articles: readonly BlogListingArticle[]
  filters?: FilterState
  onFiltersChange?: (filters: FilterState) => void
}) {
  const { topicOptions, typeOptions, topicTotal, selectedType, visibleArticles } = getBlogFilterView(articles, filters)
  const allTopicButton = useRef<HTMLButtonElement>(null)
  const [typeExpanded, setTypeExpanded] = useState(false)
  const topics = [{ slug: null, label: 'All', count: articles.length }, ...topicOptions]
  const types = [{ slug: null, label: 'All types', count: topicTotal }, ...typeOptions]

  return (
    <section className="pb-12 pt-3 sm:pt-5 lg:pt-8">
      <div className="mx-auto grid w-full max-w-7xl items-start gap-3 px-4 sm:gap-5 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8 lg:px-8">
        <aside aria-label="Article categories" className="min-w-0 rounded-xl border border-gray-200 bg-white p-1 sm:p-2 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:p-3">
          <div role="group" aria-label="Filter by product line" className="grid">
            {topics.map(({ slug, label, count }) => (
              <FilterButton
                key={slug ?? 'all'}
                label={label}
                count={count}
                active={filters.topic === slug}
                buttonRef={slug === null ? allTopicButton : undefined}
                onClick={() => onFiltersChange?.(selectBlogTopic(articles, filters, slug))}
              />
            ))}
          </div>

          <div className="mt-1 border-t border-gray-100 pt-1 lg:mt-3 lg:pt-3">
            <p className="mb-1 hidden px-2.5 text-xs font-medium text-gray-500 lg:block">Type:</p>
            <button
              type="button"
              aria-controls="blog-types"
              aria-expanded={typeExpanded}
              className="flex min-h-11 w-full items-center justify-between gap-2 rounded-md px-2.5 text-left text-sm font-medium text-gray-600 hover:bg-green-50 hover:text-green-700 focus-visible:outline-2 -outline-offset-4 focus-visible:outline-green-700 lg:hidden"
              onClick={() => setTypeExpanded(!typeExpanded)}
            >
              <span><span className="text-xs text-gray-500">Type:</span> {selectedType?.label ?? 'All types'} ({visibleArticles.length})</span>
              <span aria-hidden="true" className="text-base leading-none">{typeExpanded ? '−' : '+'}</span>
            </button>
            <div id="blog-types" role="group" aria-label="Filter by type" className={typeExpanded ? 'grid' : 'hidden lg:grid'}>
              {types.map(({ slug, label, count }) => (
                <FilterButton
                  key={slug ?? 'all'}
                  label={label}
                  count={count}
                  active={filters.type === slug}
                  onClick={() => onFiltersChange?.({ ...filters, type: slug })}
                />
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <p role="status" aria-live="polite" aria-atomic="true" className="mb-3 text-sm text-gray-600 sm:mb-4">
            Showing {visibleArticles.length} articles
          </p>

          {visibleArticles.length > 0 ? <BlogArticleGrid articles={visibleArticles} /> : (
            <div id="blog-results" className="rounded-xl border border-gray-100 px-4 py-10 text-center">
              <p className="text-sm text-gray-600">No articles in this category yet.</p>
              <button
                type="button"
                className="btn-primary mt-4 min-h-11"
                onClick={() => {
                  allTopicButton.current?.focus()
                  setTypeExpanded(false)
                  onFiltersChange?.(ALL_BLOG_FILTERS)
                }}
              >
                View all articles
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default function BlogFilters({ articles }: { articles: readonly BlogListingArticle[] }) {
  const params = useSearchParams()
  const query = params.toString()
  const filters = parseBlogFilters(params)

  useEffect(() => {
    if (window.location.pathname !== '/blog') return

    const currentParams = new URLSearchParams(window.location.search)
    const currentFilters = parseBlogFilters(currentParams)
    if (currentParams.toString() !== blogFilterQuery(currentFilters)) replaceFilters(currentFilters)
  }, [query])

  return <BlogListing articles={articles} filters={filters} onFiltersChange={replaceFilters} />
}
