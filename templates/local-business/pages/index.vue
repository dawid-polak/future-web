<script setup lang="ts">
import siteConfig from '~/site.config'

useSiteSeo({
  title: undefined, // tylko brand, bo to home
  description: siteConfig.tagline,
})
useLocalBusinessJsonLd()

// Pobieramy treść strony głównej z content/index.md
const { data: page } = await useAsyncData('home', () =>
  queryCollection('content').path('/').first()
)
</script>

<template>
  <div>
    <!-- Hero — z frontmatter strony index.md -->
    <Hero
      v-if="page?.hero"
      :eyebrow="page.hero.eyebrow"
      :title="page.hero.title"
      :subtitle="page.hero.subtitle"
      :primary-cta="page.hero.primaryCta"
      :secondary-cta="page.hero.secondaryCta"
      :image="page.hero.image"
      :image-alt="page.hero.imageAlt"
    />

    <!-- Statystyki (opcjonalne) -->
    <StatsCounter
      v-if="page?.stats"
      :title="page.stats.title"
      :subtitle="page.stats.subtitle"
      :stats="page.stats.items"
    />

    <!-- Produkty / oferta (opcjonalne) -->
    <CategoryGrid
      v-if="page?.products"
      :title="page.products.title"
      :subtitle="page.products.subtitle"
      :products="page.products.items"
      :columns="page.products.columns || 3"
    />

    <!-- Treść markdown (opcjonalna, z body strony) -->
    <section v-if="page?.body" class="section">
      <div class="container-page max-w-3xl prose dark:prose-invert">
        <ContentRenderer :value="page" />
      </div>
    </section>

    <!-- External CTA (opcjonalne) -->
    <ExternalCTA
      v-if="page?.externalCta"
      v-bind="page.externalCta"
    />

    <!-- Sekcja kontaktowa -->
    <ContactSection
      :title="page?.contactTitle || 'Skontaktuj się z nami'"
      :subtitle="page?.contactSubtitle"
      show-hours
      show-map
    />
  </div>
</template>
