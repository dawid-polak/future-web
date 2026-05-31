<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    description?: string
    href: string
    cta: string
    icon?: string
    variant?: 'primary' | 'subtle'
  }>(),
  { variant: 'primary' }
)
</script>

<template>
  <section
    class="section"
    :class="variant === 'primary' ? 'bg-primary-600 text-white' : 'bg-gray-50 dark:bg-gray-900'"
  >
    <div class="container-page">
      <div class="max-w-3xl mx-auto text-center">
        <UIcon
          v-if="icon"
          :name="icon"
          class="size-12 mx-auto mb-4"
          :class="variant === 'primary' ? 'text-white/80' : 'text-primary-600 dark:text-primary-400'"
        />
        <h2
          class="text-3xl md:text-4xl font-bold mb-4"
          :class="variant === 'primary' ? 'text-white' : 'text-gray-900 dark:text-white'"
        >
          {{ title }}
        </h2>
        <p
          v-if="description"
          class="text-lg mb-8 leading-relaxed"
          :class="variant === 'primary' ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'"
        >
          {{ description }}
        </p>

        <UButton
          :to="href"
          target="_blank"
          rel="noopener noreferrer"
          size="xl"
          :color="variant === 'primary' ? 'neutral' : 'primary'"
          :variant="variant === 'primary' ? 'solid' : 'solid'"
          trailing-icon="i-lucide-external-link"
        >
          {{ cta }}
        </UButton>
      </div>
    </div>
  </section>
</template>
