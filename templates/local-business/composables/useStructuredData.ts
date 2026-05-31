import siteConfig from '~/site.config'

/**
 * Generator JSON-LD strukturalnych danych dla SEO.
 * Używany w pages/index.vue + pages/kontakt.vue.
 */
export function useLocalBusinessJsonLd() {
  const data = computed(() => {
    const ld: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': siteConfig.business?.type || 'LocalBusiness',
      name: siteConfig.brand,
      url: siteConfig.url,
    }

    if (siteConfig.tagline) ld.description = siteConfig.tagline

    if (siteConfig.contact.address) {
      ld.address = {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.contact.address,
        addressCountry: 'PL',
      }
    }

    if (siteConfig.contact.phone) ld.telephone = siteConfig.contact.phone
    if (siteConfig.contact.email) ld.email = siteConfig.contact.email
    if (siteConfig.business?.priceRange) ld.priceRange = siteConfig.business.priceRange

    if (siteConfig.business?.geo) {
      ld.geo = {
        '@type': 'GeoCoordinates',
        latitude: siteConfig.business.geo.latitude,
        longitude: siteConfig.business.geo.longitude,
      }
    }

    if (siteConfig.openingHours) {
      ld.openingHoursSpecification = Object.entries(siteConfig.openingHours)
        .filter(([, hours]) => hours !== 'Zamknięte' && hours.includes('-'))
        .map(([days, hours]) => {
          const [opens, closes] = hours.split('-').map(s => s.trim())
          return {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: days,
            opens,
            closes,
          }
        })
    }

    if (siteConfig.socials?.length) {
      ld.sameAs = siteConfig.socials.map(s => s.url)
    }

    return ld
  })

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: () => JSON.stringify(data.value),
      },
    ],
  })
}
