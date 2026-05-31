# Playbook: Bootstrap nowego projektu Nuxt 3

## Setup od zera

```bash
pnpm create nuxt@latest <project-name>
cd <project-name>
pnpm install

# Moduły obowiązkowe
pnpm add @nuxt/ui @nuxt/content @nuxt/image @vueuse/nuxt

# Formularze
pnpm add @vee-validate/nuxt zod

# SEO
pnpm add @nuxtjs/sitemap @nuxtjs/robots
```

## nuxt.config.ts — minimalny szkielet

```ts
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  modules: [
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/image',
    '@vueuse/nuxt',
    '@vee-validate/nuxt',
    '@nuxtjs/sitemap',
  ],
  css: ['~/assets/css/main.css'],
  ssr: true,
  nitro: {
    preset: 'netlify',
  },
  site: {
    url: 'https://example.com',
    name: 'Site Name',
  },
  app: {
    head: {
      htmlAttrs: { lang: 'pl' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})
```

## app.config.ts — Nuxt UI tokens

```ts
import tokens from './design-tokens'

export default defineAppConfig({
  ui: {
    primary: tokens.colors.primary,
    gray: tokens.colors.neutral,
  },
})
```

## assets/css/main.css — Tailwind v4

```css
@import 'tailwindcss';

@theme {
  --font-heading: 'Manrope', sans-serif;
  --font-body: 'Inter', sans-serif;
}

@layer base {
  html { font-family: var(--font-body); }
  h1, h2, h3 { font-family: var(--font-heading); }
}
```

## Conditional dependencies (gdy projekt potrzebuje)

| Klient ma… | Dodaj |
|---|---|
| Formularz kontaktowy | (Netlify Forms — wystarczy `data-netlify="true"` w `<form>`) |
| Sklep / płatność | `pnpm add stripe @stripe/stripe-js` + server route |
| Panel użytkownika | `pnpm add @nuxtjs/supabase` + moduł |
| Wielojęzyczność | `pnpm add @nuxtjs/i18n` + moduł |
| Animacje | `pnpm add @vueuse/motion` |
| Analytics | (Plausible — `<script>` w `nuxt.config.ts` `app.head.script`) |

**NIE dodawaj** modułów których klient nie potrzebuje (każdy moduł = mniej performance).

## Test smoke

```bash
pnpm dev
# → otwórz http://localhost:3000
# → strona ładuje się bez błędów w konsoli
# → Lighthouse > 90 (DevTools → Lighthouse → Run audit)
```

## Build production

```bash
pnpm build
pnpm preview
# → http://localhost:3000 z bundla produkcyjnego
```
