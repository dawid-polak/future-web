# SEO migration checklist

Co musi być przeniesione ze starej strony do nowej, żeby nie stracić pozycji w Google.

## Meta tags per podstrona

- [ ] `<title>` — z `00-input/meta.json` 1:1 (lub poprawiony, ale wymień w DECISIONS.md)
- [ ] `<meta name="description">` — z `meta.json`
- [ ] `<link rel="canonical">` — wskazuje na finalny URL
- [ ] OpenGraph: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- [ ] Twitter Cards: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`

W Nuxt:
```ts
useSeoMeta({
  title: 'Tytuł strony',
  description: 'Opis',
  ogTitle: 'Tytuł OG',
  ogDescription: 'Opis OG',
  ogImage: '/og-image.jpg',
  ogUrl: 'https://example.com',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
```

## Sitemap

- [ ] `sitemap.xml` generowany przy buildzie (`@nuxtjs/sitemap`)
- [ ] Wszystkie podstrony obecne
- [ ] `<lastmod>` z daty content
- [ ] Submisja do Google Search Console po deploy

## Robots

- [ ] `robots.txt` z linkiem do sitemapy
- [ ] `User-agent: *` `Allow: /` dla produkcji
- [ ] `Disallow: /` dla preview / staging

## 301 redirects

Najważniejsze! Każdy stary URL musi mieć 301 do nowego.

- [ ] Mapa: `00-input/redirects.txt` → `03-deploy/netlify.toml`
- [ ] Format Netlify:
  ```toml
  [[redirects]]
    from = "/stary-url/oferta-letnia"
    to = "/oferta"
    status = 301
    force = true
  ```
- [ ] Sprawdzenie po deploy: `curl -I https://nowa-strona.pl/stary-url` zwraca 301

## JSON-LD strukturalne dane

Dla lokalnego biznesu:

```ts
useHead({
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Nazwa firmy',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'ul. ...',
        addressLocality: 'Warszawa',
        postalCode: '00-000',
        addressCountry: 'PL',
      },
      telephone: '+48 ...',
      email: '...',
      url: 'https://...',
      openingHoursSpecification: [...],
      geo: { '@type': 'GeoCoordinates', latitude: ..., longitude: ... },
    }),
  }],
})
```

Inne typy: `Service`, `Product`, `FAQPage`, `BreadcrumbList`, `Article` (dla bloga).

## hreflang (gdy wielojęzyczne)

```html
<link rel="alternate" hreflang="pl" href="https://example.pl/" />
<link rel="alternate" hreflang="en" href="https://example.pl/en/" />
<link rel="alternate" hreflang="x-default" href="https://example.pl/" />
```

## Performance (mocno wpływa na SEO)

- [ ] Lighthouse > 90 we wszystkich kategoriach
- [ ] LCP < 2.5s
- [ ] CLS < 0.1
- [ ] FID < 100ms
- [ ] Obrazy lazy-loaded (poza hero)
- [ ] Brak render-blocking JS
- [ ] Preconnect dla zewnętrznych domen (Google Fonts, analytics)

## Po deploy

- [ ] Submit `sitemap.xml` do Google Search Console
- [ ] Submit do Bing Webmaster Tools (opcjonalnie)
- [ ] Sprawdź wszystkie 301 redirects (`curl -I`)
- [ ] Sprawdź meta tags na produkcji
- [ ] Test JSON-LD: https://search.google.com/test/rich-results
- [ ] Test Lighthouse production: https://pagespeed.web.dev
- [ ] Sprawdź czy dawne pozycje Google się utrzymują (monitor przez 2-4 tygodnie)
