<script setup lang="ts">
const route = useRoute()
const path = computed(() => route.path)

const { data: page } = await useAsyncData(`page-${path.value}`, () =>
  queryCollection('content').path(path.value).first()
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Strona nie znaleziona' })
}

useSiteSeo({
  title: page.value.title,
  description: page.value.description,
  image: page.value.image,
})
</script>

<template>
  <div>
    <!-- Hero (opcjonalny) -->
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

    <!-- Default header (jeśli brak hero) -->
    <section v-else class="section bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div class="container-page max-w-3xl text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {{ page?.title }}
        </h1>
        <p v-if="page?.description" class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          {{ page.description }}
        </p>
      </div>
    </section>

    <!-- Stats (opcjonalne) -->
    <StatsCounter
      v-if="page?.stats"
      :title="page.stats.title"
      :subtitle="page.stats.subtitle"
      :stats="page.stats.items"
    />

    <!-- Produkty / kategorie (opcjonalne) -->
    <CategoryGrid
      v-if="page?.products"
      :title="page.products.title"
      :subtitle="page.products.subtitle"
      :products="page.products.items"
      :columns="page.products.columns || 3"
    />

    <!-- Treść markdown z body -->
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
  </div>
</template>
