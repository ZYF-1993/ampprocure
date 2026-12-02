import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import test from 'node:test'
import {
  ALL_BLOG_FILTERS,
  BLOG_TYPES,
  blogFilterQuery,
  getBlogFilterView,
  parseBlogFilters,
  selectBlogTopic,
} from '../lib/blog-filters.ts'
import { toBlogListingArticle } from '../lib/blog-listing-data.ts'

registerHooks({
  resolve(specifier, context, nextResolve) {
    const source = specifier.startsWith('@/') ? new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href : specifier
    return nextResolve(source, context)
  },
})

const { BLOG_POSTS } = await import('../lib/blog-posts.ts')
const articles = [...BLOG_POSTS]
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  .map(toBlogListingArticle)

// Counts in BLOG_TYPES order, from the proposed 34-article mapping.
const topicCounts = new Map([
  [null, [12, 10, 6, 1, 5]],
  ['22mm-push-buttons', [4, 3, 4, 1, 0]],
  ['hot-aerosol-fire-suppression-devices', [4, 5, 2, 0, 2]],
  ['pv-combiner-boxes', [4, 2, 0, 0, 3]],
])

test('All contains 34 unique articles assigned once across the three product lines', () => {
  const all = getBlogFilterView(articles, ALL_BLOG_FILTERS)
  assert.equal(all.visibleArticles.length, 34)
  assert.equal(new Set(all.visibleArticles.map(({ slug }) => slug)).size, 34)
  assert.deepEqual(all.topicOptions.map(({ count }) => count), [12, 13, 9])
  assert.equal(all.topicOptions.reduce((total, { count }) => total + count, 0), articles.length)
  assert.ok(articles.every(({ topic }) => topic !== undefined))
})

test('all topic/type combinations match the mapping and preserve source order', () => {
  for (const [topic, counts] of topicCounts) {
    const scope = getBlogFilterView(articles, { topic, type: null })
    const total = counts.reduce((sum, count) => sum + count, 0)
    assert.equal(scope.topicTotal, total, String(topic))
    assert.equal(scope.visibleArticles.length, total, String(topic))
    assert.deepEqual(scope.typeOptions.map(({ slug, count }) => [slug, count]), BLOG_TYPES.flatMap(({ slug }, index) => (
      counts[index] > 0 ? [[slug, counts[index]]] : []
    )))

    for (const [index, { slug: type, label }] of BLOG_TYPES.entries()) {
      const { visibleArticles } = getBlogFilterView(articles, { topic, type })
      assert.equal(visibleArticles.length, counts[index], `${topic ?? 'all'}/${type}`)
      assert.deepEqual(visibleArticles, articles.filter((post) => (
        (topic === null || post.topic === topic) && post.category === label
      )))
    }
  }
})

test('topic changes preserve an available type or reset an unavailable type', () => {
  const maintenance = { topic: '22mm-push-buttons', type: 'maintenance' }
  assert.deepEqual(selectBlogTopic(articles, maintenance, 'pv-combiner-boxes'), { topic: 'pv-combiner-boxes', type: null })
  assert.deepEqual(selectBlogTopic(articles, maintenance, null), { topic: null, type: 'maintenance' })
  assert.deepEqual(
    selectBlogTopic(articles, { topic: '22mm-push-buttons', type: 'selection-guide' }, 'hot-aerosol-fire-suppression-devices'),
    { topic: 'hot-aerosol-fire-suppression-devices', type: 'selection-guide' },
  )
})

test('URL filters are case-sensitive, omit defaults, and serialize topic before type', () => {
  const parse = (query) => parseBlogFilters(new URLSearchParams(query))
  assert.deepEqual(parse(''), ALL_BLOG_FILTERS)
  assert.equal(blogFilterQuery(ALL_BLOG_FILTERS), '')
  assert.equal(blogFilterQuery(parse('type=application')), 'type=application')
  assert.equal(blogFilterQuery(parse('type=maintenance&topic=pv-combiner-boxes')), 'topic=pv-combiner-boxes&type=maintenance')

  for (const search of [
    'topic=foo',
    'topic=PV-combiner-boxes',
    'topic=pv-combiner-boxes&type=Selection-Guide',
    'topic=22mm-push-buttons&topic=pv-combiner-boxes',
    'topic=22mm-push-buttons&type=',
    'type=all',
    'category=Selection%20Guide&topic=pv-combiner-boxes',
  ]) assert.deepEqual(parse(search), ALL_BLOG_FILTERS, search)
})

test('listing category overrides do not modify the shared blog category', () => {
  const slug = '22mm-push-button-replacement-retrofit-spare-parts'
  const post = BLOG_POSTS.find((article) => article.slug === slug)
  assert.equal(post.category, 'Technical Knowledge')
  assert.equal(toBlogListingArticle(post).category, 'Maintenance')
})
