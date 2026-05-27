# 02 — Stack technologiczny

## Tabela finalna

| Warstwa | Wybór | Rola |
|---|---|---|
| Meta-framework | **Nuxt 3** | SSG/SSR, file-based routing, server routes, oficjalny adapter Netlify |
| Język | **TypeScript** (strict) | Type-safety w komponentach, content i server routes |
| Biblioteka UI | **Nuxt UI v3** | Komponenty bazowe (button, input, modal, nav) z dobrym defaultem |
| Headless prymitywy | **Reka UI** (przez Nuxt UI) | Pod spodem Nuxt UI v3 — dostępne gdy potrzebny custom |
| Styling | **Tailwind CSS v4** | Utility-first, integracja z Nuxt UI |
| Content layer | **@nuxt/content** | Markdown/MDC w repo, query API, blog out-of-the-box |
| Formularze | **Netlify Forms** + **VeeValidate + Zod** | Backend-less inbox + walidacja po stronie klienta |
| Płatności | **Stripe Checkout** + **Customer Portal** | Bez custom UI; redirect do Stripe |
| Auth (gdy panel) | **Supabase Auth** + **@nuxtjs/supabase** | Tani/free na start, integruje się ze Stripe webhook |
| Obrazy | **@nuxt/image** + Netlify provider | Auto-optymalizacja, lazy loading |
| State (gdy potrzebny) | **Pinia** | Standard dla Vue/Nuxt |
| Scraping starej strony | **Firecrawl API** | Default; markdown gotowy dla LLM |
| Scraping fallback | **Playwright + Readability** | Tylko gdy Firecrawl źle łapie |
| Hosting | **Netlify** | Adapter Nuxt, Forms, Edge Functions, Image CDN |
| Analytics | **Plausible** (lub Netlify Analytics) | GDPR-friendly, bez cookies |
| Linting/format | **ESLint** + **Prettier** | Default Nuxt presety |

## Wersje (na 2026-05-23)

- Node.js: **22 LTS**
- Nuxt: **3.x** najnowszy stabilny
- Vue: **3.5+**
- TypeScript: **5.6+**
- Tailwind: **v4** (CSS-first config)
- Nuxt UI: **v3** (na Reka + Tailwind v4)

## Dlaczego te wybory

### Dlaczego Nuxt 3 a nie Vite+Vue SPA
Strony które odświeżam **mają już pozycję w Google**. SPA bez prerenderingu zabiłby SEO. Nuxt 3 robi SSG out-of-the-box, generuje statyczne HTML, deploy na Netlify CDN. Plus file-based routing oszczędza godziny.

### Dlaczego Nuxt UI a nie shadcn-vue
Nuxt UI v3 jest oficjalne, świetnie zintegrowane z Nuxt 3, bazuje na Reka + Tailwind v4 (czyli tym co i tak bym wybrał). shadcn-vue jest portem, mniej dopieszczonym. Ryzyko "wszystkie strony wyglądają tak samo" rozwiązuję w [05-DESIGN-STRATEGY.md](05-DESIGN-STRATEGY.md).

### Dlaczego Netlify Forms a nie własny endpoint
90% formularzy kontaktowych to "imię, email, treść → mail do klienta". Netlify Forms robi to bez backendu, free tier wystarcza, spam protection w cenie. Server route Nuxt zostawiam dla formularzy wymagających logiki (np. zapis do Supabase + mail + webhook).

### Dlaczego Stripe Checkout a nie custom UI
Stripe Checkout to gotowa, hostowana strona płatności PCI-compliant. Custom UI to godziny pracy na każdy projekt + odpowiedzialność za zgodność. Customer Portal podobnie — Stripe hostuje, ja podaję link.

### Dlaczego Supabase Auth a nie Clerk
Supabase ma free tier z 50k MAU i daje gratis bazę Postgres. Dla małej strony klient zapłaci $0/mc, ja zapłacę dopiero przy realnym ruchu. Clerk byłby wygodniejszy w UX, ale $25/projekt/mc po przekroczeniu free tieru to ~$600–900/mc przy 30 stronach.

### Dlaczego Firecrawl a nie własny scraper
Firecrawl zwraca markdown gotowy dla LLM, obsługuje JS-rendered content, anti-bot detection, paginację. Koszt rzędu groszy za stronę. Własny scraper z Playwright + Readability to 1–2 dni pracy + utrzymanie edge case'ów. Ekonomia mówi: kupować, nie budować.

### Dlaczego Netlify a nie Vercel/Cloudflare
Netlify ma:
- najlepszy adapter Nuxt 3 (po Vercelu, ale różnica marginalna),
- **Netlify Forms** (Vercel/Cloudflare nie mają natywnego odpowiednika — musiałbym dokładać Resend/Formspree),
- jasny pricing,
- preview deploys per PR,
- Image CDN w cenie.

## Co OBLIGATORYJNIE w każdym projekcie

Te elementy są nieodzowne — AI ma je dodawać domyślnie, bez pytania:

- **TypeScript strict mode**.
- **ESLint + Prettier** z presetem Nuxt.
- **SEO meta tags** przeniesione 1:1 ze starej strony (`useSeoMeta`, `useHead`).
- **Sitemap.xml** i **robots.txt** generowane przy buildzie.
- **OpenGraph + Twitter Cards**.
- **Strukturalne dane JSON-LD** dla LocalBusiness (przy lokalnych usługach).
- **Favicon set** (16, 32, 180 apple-touch, manifest).
- **Tracking analytics** (Plausible script) — chyba że klient nie chce.
- **Cookie banner** TYLKO gdy analytics używa cookies (Plausible nie używa — więc nie).
- **404 i 500** customowe strony.
- **Sprawdzenie czy wszystkie linki ze starej strony przekierowują** (lista 301 w `03-deploy/redirects.toml`).

## Co OPCJONALNIE (decyzja per projekt)

- Auth + Supabase (tylko gdy klient potrzebuje panelu),
- Stripe (tylko gdy klient sprzedaje online),
- i18n (na razie wszystko PL),
- Blog (gdy klient miał blog lub chce go dodać),
- Newsletter (gdy klient zbiera leady — wtedy Resend / ConvertKit).

## Czego SIĘ NIE UŻYWA

Świadomie wykluczone, żeby ograniczyć decyzyjność:

- Vuetify, PrimeVue — zbyt opinionated.
- Quasar — overkill, mobile-first nie jest priorytetem.
- Nuxt + Strapi/Directus — klient nie edytuje, CMS niepotrzebny.
- Auth.js / NextAuth-clone — bo Supabase Auth wystarczy.
- Własne hostingi typu VPS — Netlify wystarcza, zarządzanie własną infrą to czas.
- Storyblok / Sanity — jw., klient nie edytuje.
- Framer Motion / GSAP "by default" — dodajemy tylko gdy template tego wymaga, nie globalnie.
