<script setup lang="ts">
import siteConfig from '~/site.config'

const isOpen = ref(false)
const route = useRoute()

// Zamykaj menu mobilne przy zmianie route
watch(() => route.path, () => { isOpen.value = false })
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200 dark:bg-gray-950/95 dark:border-gray-800">
    <div class="container-page flex items-center justify-between h-16 md:h-20">
      <!-- Logo / brand -->
      <NuxtLink to="/" class="flex items-center gap-2 font-bold text-lg md:text-xl text-gray-900 dark:text-white">
        {{ siteConfig.brand }}
      </NuxtLink>

      <!-- Desktop nav -->
      <nav class="hidden lg:flex items-center gap-8">
        <template v-for="item in siteConfig.nav" :key="item.label">
          <SubmenuNav v-if="item.children" :item="item" />
          <NuxtLink
            v-else
            :to="item.to"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            {{ item.label }}
          </NuxtLink>
        </template>

        <!-- Primary CTA -->
        <UButton
          v-if="siteConfig.headerCta"
          :to="siteConfig.headerCta.to"
          color="primary"
          variant="solid"
          size="sm"
        >
          {{ siteConfig.headerCta.label }}
        </UButton>
      </nav>

      <!-- Mobile menu trigger -->
      <UButton
        class="lg:hidden"
        :icon="isOpen ? 'i-lucide-x' : 'i-lucide-menu'"
        variant="ghost"
        color="neutral"
        @click="isOpen = !isOpen"
        :aria-label="isOpen ? 'Zamknij menu' : 'Otwórz menu'"
      />
    </div>

    <!-- Mobile nav -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <nav v-if="isOpen" class="lg:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div class="container-page py-4 flex flex-col gap-3">
          <template v-for="item in siteConfig.nav" :key="item.label">
            <div v-if="item.children" class="flex flex-col gap-2">
              <div class="font-semibold text-gray-900 dark:text-white">{{ item.label }}</div>
              <div class="pl-4 flex flex-col gap-2">
                <NuxtLink
                  v-for="child in item.children"
                  :key="child.label"
                  :to="child.to"
                  class="text-sm text-gray-700 dark:text-gray-300 hover:text-primary-600"
                >
                  {{ child.label }}
                </NuxtLink>
              </div>
            </div>
            <NuxtLink
              v-else
              :to="item.to"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
              class="font-medium text-gray-900 dark:text-white"
            >
              {{ item.label }}
            </NuxtLink>
          </template>

          <UButton
            v-if="siteConfig.headerCta"
            :to="siteConfig.headerCta.to"
            color="primary"
            block
            class="mt-2"
          >
            {{ siteConfig.headerCta.label }}
          </UButton>
        </div>
      </nav>
    </Transition>
  </header>
</template>
