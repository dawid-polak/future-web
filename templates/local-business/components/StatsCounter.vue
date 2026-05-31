<script setup lang="ts">
interface Stat {
  value: string | number
  label: string
  suffix?: string
  icon?: string
}

defineProps<{
  title?: string
  subtitle?: string
  stats: Stat[]
}>()
</script>

<template>
  <section class="section bg-gray-50 dark:bg-gray-900">
    <div class="container-page">
      <div v-if="title || subtitle" class="text-center mb-12 md:mb-16">
        <h2 v-if="title" class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          {{ title }}
        </h2>
        <p v-if="subtitle" class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {{ subtitle }}
        </p>
      </div>

      <div
        class="grid gap-6 md:gap-8"
        :class="[
          stats.length === 2 ? 'grid-cols-1 md:grid-cols-2' : '',
          stats.length === 3 ? 'grid-cols-1 md:grid-cols-3' : '',
          stats.length === 4 ? 'grid-cols-2 md:grid-cols-4' : '',
          stats.length > 4 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5' : '',
        ]"
      >
        <div
          v-for="(stat, index) in stats"
          :key="index"
          class="text-center p-6 md:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow"
        >
          <UIcon
            v-if="stat.icon"
            :name="stat.icon"
            class="size-10 mx-auto mb-3 text-primary-600 dark:text-primary-400"
          />
          <div class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 tabular-nums">
            {{ stat.value }}<span v-if="stat.suffix" class="text-primary-600 dark:text-primary-400">{{ stat.suffix }}</span>
          </div>
          <div class="text-sm md:text-base text-gray-600 dark:text-gray-400 font-medium">
            {{ stat.label }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
