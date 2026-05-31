// https://nuxt.com/docs/api/configuration/nuxt-config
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

  // Default site config — projects override this in their nuxt.config.ts
  site: {
    url: 'https://example.com',
    name: 'Local Business',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pl' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  // Nitro preset domyślnie — projekt nadpisuje na 'netlify' przy generowaniu
  nitro: {
    preset: 'static',
  },

  typescript: {
    strict: true,
    typeCheck: false, // włącz w CI, nie w dev (wolne)
  },

  // Content module — pages z content/ directory
  content: {
    build: {
      markdown: {
        toc: {
          depth: 3,
          searchDepth: 3,
        },
      },
    },
  },

  // Sitemap auto-generation
  sitemap: {
    autoLastmod: true,
  },
})
