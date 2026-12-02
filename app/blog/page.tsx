import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { Suspense } from 'react'
import { BLOG_POSTS, BLOG_TAGS } from '@/lib/blog-posts'
import { toBlogListingArticle } from '@/lib/blog-listing-data'
import { absoluteOptimizedSrc } from '@/lib/optimized-image'
import { buildPageMetadata, jsonLdScript } from '@/lib/seo'
import { DEFAULT_KEYWORDS, SITE_URL } from '@/lib/site-config'
import BlogFilters, { BlogListing } from './BlogFilters'

export const metadata = buildPageMetadata({
  title: 'Blog',
  description:
    'Technical articles, selection guides, and installation best practices from UPprocure engineers — covering circuit breakers, SPDs, ATS, PV systems, and more.',
  path: '/blog',
  keywords: [...DEFAULT_KEYWORDS, ...BLOG_TAGS],
})

const posts = [...BLOG_POSTS].sort((a, b) => Date.parse(a.publishedAt) - Date.parse(b.publishedAt))
const listingArticles = posts.map(toBlogListingArticle)

const blogListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Technical Resources',
  url: `${SITE_URL}/blog`,
  blogPost: posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    url: `${SITE_URL}/blog/${post.slug}`,
    image: absoluteOptimizedSrc(post.image),
  })),
}

export default function BlogPage() {
  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(blogListJsonLd),
        }}
      />

      <section className="border-b border-gray-100 bg-gray-50 py-4 sm:py-8 lg:py-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog', path: '/blog' }]} />
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Technical Resources</h1>
          <p className="mt-2 max-w-2xl text-sm leading-5 text-gray-500 sm:mt-3 sm:text-base sm:leading-6">
            Selection guides, installation tips, and technical insights from the UPprocure engineering team.
          </p>
        </div>
      </section>

      <Suspense fallback={<BlogListing articles={listingArticles} />}>
        <BlogFilters articles={listingArticles} />
      </Suspense>

      <section className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto w-full max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900">Stay Updated with Technical Guides</h2>
          <p className="mt-2 text-sm text-gray-500">
            New articles on electrical protection, energy efficiency, and smart building technology every month.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Subscribe via Contact Form
          </Link>
        </div>
      </section>
    </main>
  )
}
