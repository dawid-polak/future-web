<script setup lang="ts">
interface CTA {
  label: string
  to: string
  variant?: 'solid' | 'outline'
  external?: boolean
}

defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
  primaryCta?: CTA
  secondaryCta?: CTA
  image?: string
  imageAlt?: string
}>()
</script>

<template>
  <section class="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-950">
    <div class="container-page py-16 md:py-24 lg:py-32">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Content -->
        <div class="text-center lg:text-left">
          <div
            v-if="eyebrow"
            class="inline-block px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full"
          >
            {{ eyebrow }}
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white mb-6">
            {{ title }}
          </h1>

          <p
            v-if="subtitle"
            class="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
          >
            {{ subtitle }}
          </p>

          <div v-if="primaryCta || secondaryCta" class="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <UButton
              v-if="primaryCta"
              :to="primaryCta.to"
              :target="primaryCta.external ? '_blank' : undefined"
              :rel="primaryCta.external ? 'noopener noreferrer' : undefined"
              color="primary"
              size="xl"
              :variant="primaryCta.variant || 'solid'"
            >
              {{ primaryCta.label }}
            </UButton>
            <UButton
              v-if="secondaryCta"
              :to="secondaryCta.to"
              :target="secondaryCta.external ? '_blank' : undefined"
              :rel="secondaryCta.external ? 'noopener noreferrer' : undefined"
              color="neutral"
              size="xl"
              :variant="secondaryCta.variant || 'outline'"
            >
              {{ secondaryCta.label }}
            </UButton>
          </div>
        </div>

        <!-- Image -->
        <div v-if="image" class="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
          <NuxtImg
            :src="image"
            :alt="imageAlt || title"
            class="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </div>
  </section>
</template>
