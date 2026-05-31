import siteConfig from '~/site.config'

/**
 * Wrapper na useSeoMeta z defaultami z siteConfig.
 */
export function useSiteSeo(opts: {
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'article'
}) {
  const fullTitle = opts.title
    ? `${opts.title} | ${siteConfig.brand}`
    : siteConfig.brand

  const description = opts.description || siteConfig.tagline || ''

  useSeoMeta({
    title: fullTitle,
    description,
    ogTitle: fullTitle,
    ogDescription: description,
    ogImage: opts.image,
    ogType: opts.type || 'website',
    ogSiteName: siteConfig.brand,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: opts.image,
  })
}
