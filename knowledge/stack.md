# Stack — co używamy

| Warstwa | Wybór |
|---|---|
| Framework | Nuxt 3 + TypeScript (strict) |
| UI | Nuxt UI v3 (na Reka UI + Tailwind v4) |
| Content | @nuxt/content (markdown w repo) |
| Image | @nuxt/image |
| Forms | Netlify Forms + VeeValidate + Zod |
| Payments | Stripe Checkout + Customer Portal (gdy potrzeba) |
| Auth | Supabase Auth + @nuxtjs/supabase (gdy panel) |
| Scraping | Firecrawl (przez `pipeline/`) |
| Hosting | Netlify |
| Analytics | Plausible (gdy klient chce) |
| Node | 22 LTS |
| Package manager | pnpm 9+ |

## Co OBLIGATORYJNIE w każdym projekcie

- TypeScript strict mode
- ESLint + Prettier (preset Nuxt)
- SEO meta tags (`useSeoMeta`, `useHead`)
- Sitemap.xml + robots.txt
- OpenGraph + Twitter Cards
- JSON-LD strukturalne dane (LocalBusiness dla lokalnych)
- Favicon set (16, 32, 180 apple, manifest)
- 404 i 500 customowe strony
- 301 redirects ze starych URL-i (`03-deploy/redirects.toml`)

## Co OPCJONALNIE (decyzja per projekt — z briefu)

- Auth (Supabase) — gdy klient potrzebuje panelu użytkownika
- Stripe — gdy klient sprzedaje online
- Netlify Forms — gdy potrzeba formularza kontaktowego
- Cookie banner — gdy używamy cookies (Plausible nie używa → nie wstawiamy)
- Blog — gdy klient miał blog lub chce go dodać
- i18n — gdy strona wielojęzyczna
- Animacje (`@vueuse/motion`) — tylko gdy template wymaga

## Czego NIE używamy

- Vuetify, PrimeVue (zbyt opinionated)
- Quasar (overkill)
- Strapi/Sanity/Directus (klient nie edytuje)
- Framer Motion / GSAP "by default"
- Własne VPS (Netlify wystarcza)

## AI ma rozpoznawać z briefu / scrape

Czy klient ma na obecnej stronie:
- Formularz kontaktowy → tak/nie
- Sklep / koszyk / płatności → tak/nie
- Login / konto użytkownika → tak/nie
- Blog → tak/nie
- Wersję w innym języku → tak/nie

I **nie dodawać** elementów których klient nie miał, chyba że brief mówi inaczej.

Pełne uzasadnienie wyborów: `docs/02-STACK.md`.
