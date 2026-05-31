<script setup lang="ts">
import siteConfig from '~/site.config'

defineProps<{
  title?: string
  subtitle?: string
  showHours?: boolean
  showMap?: boolean
}>()
</script>

<template>
  <section class="section bg-gray-50 dark:bg-gray-900">
    <div class="container-page">
      <div class="max-w-3xl mx-auto text-center mb-12">
        <h2 v-if="title" class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          {{ title }}
        </h2>
        <p v-if="subtitle" class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          {{ subtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <!-- Kontakt info -->
        <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-10 shadow-sm">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Dane kontaktowe</h3>
          <ul class="space-y-5">
            <li v-if="siteConfig.contact.address" class="flex items-start gap-4">
              <div class="size-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-map-pin" class="size-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Adres</div>
                <div class="text-gray-700 dark:text-gray-300">{{ siteConfig.contact.address }}</div>
              </div>
            </li>

            <li v-if="siteConfig.contact.phone" class="flex items-start gap-4">
              <div class="size-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-phone" class="size-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Telefon</div>
                <a :href="`tel:${siteConfig.contact.phone}`" class="text-lg text-primary-600 dark:text-primary-400 hover:underline">
                  {{ siteConfig.contact.phone }}
                </a>
              </div>
            </li>

            <li v-if="siteConfig.contact.email" class="flex items-start gap-4">
              <div class="size-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-mail" class="size-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Email</div>
                <a :href="`mailto:${siteConfig.contact.email}`" class="text-primary-600 dark:text-primary-400 hover:underline break-all">
                  {{ siteConfig.contact.email }}
                </a>
              </div>
            </li>

            <li v-if="showHours && siteConfig.openingHours" class="flex items-start gap-4">
              <div class="size-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-clock" class="size-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-900 dark:text-white mb-1">Godziny otwarcia</div>
                <ul class="text-sm text-gray-700 dark:text-gray-300 space-y-0.5">
                  <li v-for="(hours, day) in siteConfig.openingHours" :key="day" class="flex justify-between gap-4">
                    <span class="font-medium">{{ day }}</span>
                    <span>{{ hours }}</span>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </div>

        <!-- Mapa (Google embed) -->
        <div v-if="showMap && siteConfig.contact.mapEmbedUrl" class="rounded-2xl overflow-hidden shadow-sm aspect-square lg:aspect-auto lg:min-h-[400px]">
          <iframe
            :src="siteConfig.contact.mapEmbedUrl"
            class="w-full h-full border-0"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Lokalizacja na mapie"
          />
        </div>
        <div v-else-if="showMap" class="rounded-2xl overflow-hidden shadow-sm aspect-square lg:aspect-auto lg:min-h-[400px] bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
          <span class="text-sm">Mapa nie skonfigurowana</span>
        </div>
      </div>
    </div>
  </section>
</template>
