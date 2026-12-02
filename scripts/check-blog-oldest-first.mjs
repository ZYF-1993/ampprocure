// Run with Node after the default Next.js build.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { registerHooks } from 'node:module'
import { BLOG_TOPICS, getBlogFilterView } from '../lib/blog-filters.ts'
import { toBlogListingArticle } from '../lib/blog-listing-data.ts'

registerHooks({
  resolve(specifier, context, nextResolve) {
    const source = specifier.startsWith('@/') ? new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href : specifier
    return nextResolve(source, context)
  },
})

const { BLOG_POSTS } = await import('../lib/blog-posts.ts')
const sourceByPath = new Map(BLOG_POSTS.map((post, index) => [post.path, { post, index }]))
const html = await readFile(new URL('../.next/server/app/blog.html', import.meta.url), 'utf8')
const blog = [...html.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
  .map((match) => JSON.parse(match[1]))
  .find((entry) => entry['@type'] === 'Blog')
assert.ok(blog, 'The prerendered blog page includes Blog JSON-LD')

const cardPaths = [...html.matchAll(/<a\b[^>]*\bhref="(\/blog\/[^"?#]+)"/g)].map((match) => match[1])
assert.equal(cardPaths.length, BLOG_POSTS.length, 'All articles are rendered as cards')
assert.equal(new Set(cardPaths).size, cardPaths.length, 'Each article has one card')
assert.deepEqual(blog.blogPost.map(({ url }) => new URL(url).pathname), cardPaths, 'JSON-LD follows the card order')

const orderedPosts = blog.blogPost.map(({ url, datePublished }) => {
  const source = sourceByPath.get(new URL(url).pathname)
  assert.ok(source, `Known blog article ${url}`)
  assert.equal(datePublished, source.post.publishedAt)
  return source
})

const publishedDates = BLOG_POSTS.map(({ publishedAt }) => Date.parse(publishedAt))
const earliest = Math.min(...publishedDates)
const latest = Math.max(...publishedDates)
assert.equal(Date.parse(orderedPosts[0].post.publishedAt), earliest, 'The first card is the earliest')
assert.equal(Date.parse(orderedPosts.at(-1).post.publishedAt), latest, 'The last card is the latest')

function assertOldestFirst(articles) {
  for (let index = 1; index < articles.length; index++) {
    const previous = articles[index - 1]
    const current = articles[index]
    const previousDate = Date.parse(previous.publishedAt)
    const currentDate = Date.parse(current.publishedAt)
    assert.ok(previousDate <= currentDate, `${previous.slug} comes after ${current.slug} by date`)
    if (previousDate === currentDate) {
      assert.ok(sourceByPath.get(`/blog/${previous.slug}`).index < sourceByPath.get(`/blog/${current.slug}`).index,
        `Same-day articles retain their source order: ${previous.slug}, ${current.slug}`)
    }
  }
}

const articles = orderedPosts.map(({ post }) => toBlogListingArticle(post))
assertOldestFirst(articles)
for (const { slug } of BLOG_TOPICS) {
  const { visibleArticles } = getBlogFilterView(articles, { topic: slug, type: null })
  assert.ok(visibleArticles.length > 0, `There are articles in ${slug}`)
  assertOldestFirst(visibleArticles)
  console.log(`${slug}: ${visibleArticles.length} cards, oldest first`)
}

console.log(`${articles.length} cards and matching JSON-LD: ${articles[0].publishedAt} to ${articles.at(-1).publishedAt}`)
