<script setup lang="ts">
interface Product {
  title: string
  description?: string
  image?: string
  imageAlt?: string
  to?: string
  price?: string
  badge?: string
  features?: { icon?: string; label: string }[]
}

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    products: Product[]
    columns?: 2 | 3 | 4
  }>(),
  { columns: 3 }
)
</script>

<template>
  <section class="section">
    <div class="container-page">
      <div v-if="title || subtitle" class="max-w-3xl mx-auto text-center mb-12 md:mb-16">
        <h2 v-if="title" class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          {{ title }}
        </h2>
        <p v-if="subtitle" class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          {{ subtitle }}
        </p>
      </div>

      <div
        class="grid gap-6 md:gap-8"
        :class="[
          'grid-cols-1',
          columns === 2 ? 'sm:grid-cols-2' : '',
          columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : '',
          columns === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : '',
        ]"
      >
        <ProductCard
          v-for="(product, i) in products"
          :key="product.to || product.title || i"
          v-bind="product"
        />
      </div>
    </div>
  </section>
</template>
