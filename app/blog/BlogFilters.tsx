'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useRef } from 'react'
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

const chipClass = 'shrink-0 whitespace-nowrap rounded-full border font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700'

function chipColors(selected: boolean) {
  return selected
    ? 'border-green-700 bg-green-700 text-white'
    : 'border-gray-200 bg-white text-gray-600 hover:border-green-700 hover:text-green-700'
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
  const types = [{ slug: null, label: 'All types', count: topicTotal }, ...typeOptions]
  const unavailableType = selectedType && !typeOptions.some(({ slug }) => slug === selectedType.slug)

  return (
    <section className="pb-12 pt-5 sm:pt-6">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <div role="group" aria-label="Filter by product line" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1">
            <button
              ref={allTopicButton}
              type="button"
              aria-pressed={filters.topic === null}
              aria-controls="blog-results"
              className={`${chipClass} min-h-11 px-4 text-sm ${chipColors(filters.topic === null)}`}
              onClick={() => onFiltersChange?.(selectBlogTopic(articles, filters, null))}
            >
              All ({articles.length})
            </button>
            {topicOptions.map(({ slug, label, count }) => (
              <button
                key={slug}
                type="button"
                aria-pressed={filters.topic === slug}
                aria-controls="blog-results"
                className={`${chipClass} min-h-11 px-4 text-sm ${chipColors(filters.topic === slug)}`}
                onClick={() => onFiltersChange?.(selectBlogTopic(articles, filters, slug))}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          <div role="group" aria-label="Filter by type" className="hidden flex-wrap items-center gap-2 lg:flex">
            <span className="mr-1 text-xs font-medium text-gray-500">Type:</span>
            {types.map(({ slug, label, count }) => (
              <button
                key={slug ?? 'all'}
                type="button"
                aria-pressed={filters.type === slug}
                aria-controls="blog-results"
                className={`${chipClass} min-h-8 px-3 text-xs ${chipColors(filters.type === slug)}`}
                onClick={() => onFiltersChange?.({ ...filters, type: slug })}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 lg:hidden">
            <span className="text-xs font-medium text-gray-500">Type:</span>
            <select
              aria-controls="blog-results"
              className="min-h-11 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-base text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              value={filters.type ?? ''}
              onChange={(event) => {
                const option = types.find(({ slug }) => (slug ?? '') === event.currentTarget.value)
                if (option) onFiltersChange?.({ ...filters, type: option.slug })
              }}
            >
              {unavailableType && <option value={selectedType.slug} hidden disabled>{selectedType.label}</option>}
              {types.map(({ slug, label, count }) => (
                <option key={slug ?? 'all'} value={slug ?? ''}>{label} ({count})</option>
              ))}
            </select>
          </label>
        </div>

        <p role="status" aria-live="polite" aria-atomic="true" className="mb-4 mt-5 text-sm text-gray-600">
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
                onFiltersChange?.(ALL_BLOG_FILTERS)
              }}
            >
              View all articles
            </button>
          </div>
        )}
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
