import type { BlogPost } from '@/lib/blog-posts'

export const BLOG_TOPICS = [
  { slug: '22mm-push-buttons', label: '22mm Push Buttons' },
  { slug: 'hot-aerosol-fire-suppression-devices', label: 'Hot Aerosol Fire Suppression Devices' },
  { slug: 'pv-combiner-boxes', label: 'PV Combiner Boxes' },
] as const

export const BLOG_TYPES = [
  { slug: 'selection-guide', label: 'Selection Guide' },
  { slug: 'technical-knowledge', label: 'Technical Knowledge' },
  { slug: 'application', label: 'Application' },
  { slug: 'maintenance', label: 'Maintenance' },
  { slug: 'market-insight', label: 'Market Insight' },
] as const satisfies ReadonlyArray<{ slug: string; label: BlogPost['category'] }>

export type BlogTopic = (typeof BLOG_TOPICS)[number]['slug']
export type BlogType = (typeof BLOG_TYPES)[number]['slug']
export type BlogFilters = Readonly<{ topic: BlogTopic | null; type: BlogType | null }>

type FilterableArticle = {
  topic?: BlogTopic
  category: BlogPost['category']
}

export const ALL_BLOG_FILTERS: BlogFilters = { topic: null, type: null }

export function parseBlogFilters(params: URLSearchParams): BlogFilters {
  for (const key of params.keys()) {
    if ((key !== 'topic' && key !== 'type') || params.getAll(key).length !== 1) return ALL_BLOG_FILTERS
  }

  const topicValue = params.get('topic')
  const typeValue = params.get('type')
  const topic = BLOG_TOPICS.find(({ slug }) => slug === topicValue)?.slug ?? null
  const type = BLOG_TYPES.find(({ slug }) => slug === typeValue)?.slug ?? null

  if ((topicValue !== null && topic === null) || (typeValue !== null && type === null)) return ALL_BLOG_FILTERS
  return { topic, type }
}

export function blogFilterQuery({ topic, type }: BlogFilters): string {
  const params = new URLSearchParams()
  if (topic) params.set('topic', topic)
  if (type) params.set('type', type)
  return params.toString()
}

export function getBlogFilterView<Article extends FilterableArticle>(articles: readonly Article[], filters: BlogFilters) {
  const topicOptions = BLOG_TOPICS.map((topic) => ({
    ...topic,
    count: articles.filter((article) => article.topic === topic.slug).length,
  }))
  const topicArticles = filters.topic ? articles.filter((article) => article.topic === filters.topic) : articles
  const typeOptions = BLOG_TYPES.map((type) => ({
    ...type,
    count: topicArticles.filter((article) => article.category === type.label).length,
  })).filter(({ count }) => count > 0)
  const selectedType = BLOG_TYPES.find(({ slug }) => slug === filters.type)

  return {
    topicOptions,
    typeOptions,
    topicTotal: topicArticles.length,
    selectedType,
    visibleArticles: selectedType ? topicArticles.filter((article) => article.category === selectedType.label) : topicArticles,
  }
}

export function selectBlogTopic(articles: readonly FilterableArticle[], current: BlogFilters, topic: BlogFilters['topic']): BlogFilters {
  const selectedType = BLOG_TYPES.find(({ slug }) => slug === current.type)
  const keepType = selectedType && articles.some((article) => (
    (!topic || article.topic === topic) && article.category === selectedType.label
  ))
  return { topic, type: keepType ? selectedType.slug : null }
}
