/**
 * `site.config.ts` — domyślna konfiguracja templatu.
 *
 * UWAGA: `fw generate` NADPISUJE ten plik wartościami z briefu projektu.
 * Edycje robione tutaj zostaną nadpisane przy następnym `fw generate`.
 *
 * Typy: `./site.config.types.ts`.
 */

import type { SiteConfig } from './site.config.types'

const config: SiteConfig = {
  brand: 'Local Business Demo',
  tagline: 'Przykładowa strona pokazująca możliwości templatu',
  url: 'https://example.com',
  language: 'pl',

  nav: [
    { label: 'Start', to: '/' },
    { label: 'Oferta', to: '/oferta' },
    { label: 'O nas', to: '/o-nas' },
    { label: 'Kontakt', to: '/kontakt' },
  ],

  headerCta: { label: 'Zarezerwuj', to: '/kontakt' },

  contact: {
    address: 'ul. Przykładowa 1, 00-000 Warszawa',
    phone: '+48 600 000 000',
    email: 'kontakt@example.com',
  },

  openingHours: {
    'Pn-Pt': '8:00 - 18:00',
    'Sob': '9:00 - 14:00',
    'Nd': 'Zamknięte',
  },

  socials: [
    { platform: 'Facebook', url: 'https://facebook.com/example', icon: 'i-simple-icons-facebook' },
    { platform: 'Instagram', url: 'https://instagram.com/example', icon: 'i-simple-icons-instagram' },
  ],

  business: {
    type: 'LocalBusiness',
    priceRange: '$$',
  },
}

export default config
