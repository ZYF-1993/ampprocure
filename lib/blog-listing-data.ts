import type { BlogTopic } from '@/lib/blog-filters'
import type { BlogPost } from '@/lib/blog-posts'

export type BlogListingArticle = Pick<BlogPost,
  'slug' | 'title' | 'description' | 'image' | 'imageAlt' | 'imageFit' | 'publishedAt' | 'readingMinutes' | 'tags' | 'category'
> & { topic?: BlogTopic }

const pushButtons = '22mm-push-buttons'
const hotAerosol = 'hot-aerosol-fire-suppression-devices'
const pvCombinerBoxes = 'pv-combiner-boxes'

// Topic and category assignments used by /blog only.
const classifications: Readonly<Record<string, { topic: BlogTopic; category?: BlogPost['category'] } | undefined>> = {
  'hot-aerosol-fire-suppression-device-form-factors-din-rail-round-square': { topic: hotAerosol, category: 'Selection Guide' },
  'hot-aerosol-fire-suppression-device-nameplate-labeling-receiving-check': { topic: hotAerosol },
  'hot-aerosol-fire-suppression-device-oem-panel-integration-documentation': { topic: hotAerosol, category: 'Application' },
  '22mm-control-station-layout-grouping-spacing': { topic: pushButtons, category: 'Application' },
  '22mm-push-button-replacement-retrofit-spare-parts': { topic: pushButtons, category: 'Maintenance' },
  '22mm-control-station-enclosure-selection-depth-sealing': { topic: pushButtons, category: 'Selection Guide' },
  '22mm-double-push-button-symbol-marked-flush-guide': { topic: pushButtons },
  'eb2m-22mm-push-button-part-number-rfq-checklist': { topic: pushButtons, category: 'Selection Guide' },
  '22mm-push-button-switch-incoming-inspection-qc-guide': { topic: pushButtons },
  '22mm-push-button-switch-wiring-installation-guide': { topic: pushButtons, category: 'Application' },
  '22mm-illuminated-push-button-voltage-color-guide': { topic: pushButtons, category: 'Selection Guide' },
  '22mm-push-button-ip40-ip65-industrial-applications': { topic: pushButtons },
  'how-to-choose-22mm-push-button-switch': { topic: pushButtons },
  '22mm-emergency-stop-button-twist-release-guide': { topic: pushButtons },
  '22mm-selector-switch-key-switch-spring-return-hand-off-auto': { topic: pushButtons },
  'what-is-din-rail-aerosol-fire-extinguisher-technical-guide': { topic: hotAerosol },
  'din-rail-aerosol-fire-extinguisher-price-guide-2026': { topic: hotAerosol },
  'how-does-aerosol-fire-extinguisher-work-electrical-cabinets': { topic: hotAerosol },
  'top-8-applications-din-rail-aerosol-fire-extinguishers-2026': { topic: hotAerosol },
  'aerosol-vs-fm200-vs-co2-vs-novec-1230-switchgear-fire-suppression': { topic: hotAerosol },
  'how-to-size-din-rail-aerosol-fire-extinguisher-calculation-guide': { topic: hotAerosol },
  'din-rail-aerosol-fire-extinguisher-specifications': { topic: hotAerosol },
  'aerosol-fire-extinguisher-certifications-ce-en-15276-ul-ccc': { topic: hotAerosol },
  'din-rail-aerosol-fire-extinguisher-buyers-checklist-2026': { topic: hotAerosol },
  'din-rail-aerosol-fire-extinguisher-china-sourcing-guide': { topic: hotAerosol, category: 'Market Insight' },
  'how-to-vet-pv-combiner-box-manufacturer': { topic: pvCombinerBoxes },
  'pv-combiner-box-price-guide-2026': { topic: pvCombinerBoxes },
  'how-to-choose-pv-combiner-box-string-count': { topic: pvCombinerBoxes },
  'ip65-vs-ip66-vs-ip67-pv-combiner-box': { topic: pvCombinerBoxes, category: 'Selection Guide' },
  'pv-combiner-box-certifications-iec-ce-ul': { topic: pvCombinerBoxes },
  'dc-vs-ac-pv-combiner-box': { topic: pvCombinerBoxes, category: 'Selection Guide' },
  'pv-combiner-box-buyers-checklist': { topic: pvCombinerBoxes },
  'pv-combiner-box-sourcing-china-2026': { topic: pvCombinerBoxes, category: 'Market Insight' },
  'what-is-solar-pv-combiner-box-photovoltaic-designs': { topic: pvCombinerBoxes, category: 'Technical Knowledge' },
  'eb2m-type-a-vs-type-b-22mm-push-button-body-selection': { topic: pushButtons, category: 'Selection Guide' },
  '22mm-push-button-ac-15-dc-13-contact-rating-guide': { topic: pushButtons, category: 'Technical Knowledge' },
  '22mm-push-button-sample-kit-oem-private-label-evaluation': { topic: pushButtons, category: 'Application' },
  'hot-aerosol-fire-suppression-device-passive-vs-monitored-trigger-selection': { topic: hotAerosol, category: 'Selection Guide' },
  'hot-aerosol-fire-suppression-devices-pv-combiner-box-dc-enclosure-application': { topic: hotAerosol, category: 'Application' },
  'hot-aerosol-fire-suppression-device-service-life-replacement-planning': { topic: hotAerosol, category: 'Maintenance' },
  'pv-combiner-box-model-code-ha-ht-pcb-m-explained': { topic: pvCombinerBoxes, category: 'Technical Knowledge' },
  'plastic-vs-steel-pv-combiner-box-ha-ht-pcb-m-selection': { topic: pvCombinerBoxes, category: 'Selection Guide' },
  'pv-combiner-box-single-line-diagram-custom-quote-package': { topic: pvCombinerBoxes, category: 'Application' },
  'pv-combiner-vs-lightning-protection-vs-circuit-breaker-box': { topic: pvCombinerBoxes },
  'dc-ac-combiner-box-single-enclosure-guide': { topic: pvCombinerBoxes },
  'battery-combiner-box-and-solar-isolator-switch-storage-guide': { topic: pvCombinerBoxes },
}

export function toBlogListingArticle(post: BlogPost): BlogListingArticle {
  const classification = classifications[post.slug]

  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    image: post.image,
    imageAlt: post.imageAlt,
    imageFit: post.imageFit,
    publishedAt: post.publishedAt,
    readingMinutes: post.readingMinutes,
    tags: post.tags,
    category: classification?.category ?? post.category,
    topic: classification?.topic,
  }
}
