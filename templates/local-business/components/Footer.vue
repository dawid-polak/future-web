<script setup lang="ts">
import siteConfig from '~/site.config'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-gray-900 text-gray-300">
    <div class="container-page py-12 md:py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        <!-- Brand + opis -->
        <div>
          <div class="text-xl font-bold text-white mb-3">{{ siteConfig.brand }}</div>
          <p v-if="siteConfig.tagline" class="text-sm leading-relaxed text-gray-400">
            {{ siteConfig.tagline }}
          </p>
        </div>

        <!-- Kontakt -->
        <div>
          <h3 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">Kontakt</h3>
          <ul class="space-y-2 text-sm">
            <li v-if="siteConfig.contact.address" class="flex items-start gap-2">
              <UIcon name="i-lucide-map-pin" class="size-4 mt-0.5 shrink-0" />
              <span>{{ siteConfig.contact.address }}</span>
            </li>
            <li v-if="siteConfig.contact.phone" class="flex items-center gap-2">
              <UIcon name="i-lucide-phone" class="size-4 shrink-0" />
              <a :href="`tel:${siteConfig.contact.phone}`" class="hover:text-white transition-colors">
                {{ siteConfig.contact.phone }}
              </a>
            </li>
            <li v-if="siteConfig.contact.email" class="flex items-center gap-2">
              <UIcon name="i-lucide-mail" class="size-4 shrink-0" />
              <a :href="`mailto:${siteConfig.contact.email}`" class="hover:text-white transition-colors">
                {{ siteConfig.contact.email }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Social + nav -->
        <div>
          <h3 v-if="siteConfig.socials?.length" class="text-sm font-semibold text-white uppercase tracking-wider mb-4">Śledź nas</h3>
          <div v-if="siteConfig.socials?.length" class="flex gap-3 mb-6">
            <a
              v-for="social in siteConfig.socials"
              :key="social.platform"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.platform"
              class="size-10 rounded-full bg-gray-800 hover:bg-primary-600 transition-colors flex items-center justify-center"
            >
              <UIcon :name="social.icon" class="size-5" />
            </a>
          </div>

          <h3 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">Strona</h3>
          <ul class="space-y-2 text-sm">
            <li v-for="item in siteConfig.nav.filter(i => !i.children && !i.external)" :key="item.label">
              <NuxtLink :to="item.to" class="hover:text-white transition-colors">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-sm text-gray-500">
        <div>© {{ year }} {{ siteConfig.brand }}. Wszelkie prawa zastrzeżone.</div>
        <div class="text-xs">
          Odświeżone przez <span class="text-gray-400">FutureWeb</span>
        </div>
      </div>
    </div>
  </footer>
</template>
