/**
 * Typy konfiguracji site.
 * Plik osobny od `site.config.ts` żeby `fw generate` mógł bezpiecznie
 * nadpisywać `site.config.ts` bez utraty typów.
 */

export interface NavItem {
  label: string
  to: string
  external?: boolean
  children?: NavItem[]
}

export interface SocialLink {
  platform: string
  url: string
  icon: string
}

export interface SiteConfig {
  brand: string
  tagline?: string
  url: string
  language: string
  nav: NavItem[]
  headerCta?: { label: string; to: string; external?: boolean }
  contact: {
    address?: string
    phone?: string
    email?: string
    mapEmbedUrl?: string
  }
  openingHours?: Record<string, string>
  socials?: SocialLink[]
  business?: {
    type: 'LocalBusiness' | 'Restaurant' | 'Store' | 'ProfessionalService' | 'AutomotiveBusiness'
    geo?: { latitude: number; longitude: number }
    priceRange?: string
  }
}
