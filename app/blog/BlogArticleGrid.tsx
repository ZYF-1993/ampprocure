import Link from 'next/link'
import OptimizedImage from '@/components/OptimizedImage'
import type { BlogListingArticle } from '@/lib/blog-listing-data'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`))
}

export default function BlogArticleGrid({ articles }: { articles: readonly BlogListingArticle[] }) {
  return (
    <div id="blog-results" className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {articles.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          aria-label={post.title}
          className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="relative h-32 w-full overflow-hidden bg-gray-100 sm:h-48">
            <OptimizedImage
              src={post.image}
              alt={post.imageAlt ?? post.title}
              variant="thumb"
              fill
              className={post.imageFit === 'contain'
                ? 'object-contain'
                : 'object-cover transition-transform duration-300 group-hover:scale-105'}
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 34vw, 305px"
            />
          </div>
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                  {tag}
                </span>
              ))}
            </div>
            <span className="mt-2 text-xs text-gray-500">{post.category}</span>
            <h2 className="mt-3 line-clamp-2 text-sm font-semibold leading-snug text-gray-900 transition-colors group-hover:text-green-700">
              {post.title}
            </h2>
            <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-gray-500">{post.description}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
              <span>{formatDate(post.publishedAt)}</span>
              <span>{post.readingMinutes} min read</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
