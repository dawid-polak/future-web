<script setup lang="ts">
interface Feature {
  icon?: string
  label: string
}

defineProps<{
  title: string
  description?: string
  image?: string
  imageAlt?: string
  to?: string
  price?: string
  features?: Feature[]
  badge?: string
}>()
</script>

<template>
  <article class="group relative flex flex-col bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300">
    <!-- Image -->
    <div v-if="image" class="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
      <NuxtImg
        :src="image"
        :alt="imageAlt || title"
        class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      />
      <div v-if="badge" class="absolute top-3 left-3 px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-primary-600 text-white rounded-full">
        {{ badge }}
      </div>
    </div>

    <!-- Content -->
    <div class="flex-1 flex flex-col p-6">
      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
        <NuxtLink v-if="to" :to="to" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          <span class="absolute inset-0" aria-hidden="true" />
          {{ title }}
        </NuxtLink>
        <template v-else>{{ title }}</template>
      </h3>

      <p v-if="description" class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">
        {{ description }}
      </p>

      <ul v-if="features?.length" class="space-y-1.5 mb-4">
        <li v-for="(feature, i) in features" :key="i" class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <UIcon
            :name="feature.icon || 'i-lucide-check'"
            class="size-4 text-primary-600 dark:text-primary-400 shrink-0"
          />
          {{ feature.label }}
        </li>
      </ul>

      <div v-if="price" class="mt-auto pt-4 flex items-end justify-between border-t border-gray-100 dark:border-gray-800">
        <div>
          <div class="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Cena</div>
          <div class="text-2xl font-bold text-gray-900 dark:text-white">{{ price }}</div>
        </div>
        <UButton v-if="to" :to="to" color="primary" variant="ghost" trailing-icon="i-lucide-arrow-right" size="sm">
          Szczegóły
        </UButton>
      </div>
    </div>
  </article>
</template>
