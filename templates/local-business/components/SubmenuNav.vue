<script setup lang="ts">
import type { NavItem } from '~/site.config'

defineProps<{
  item: NavItem
}>()
</script>

<template>
  <UPopover mode="hover" :content="{ side: 'bottom', align: 'start' }">
    <button
      type="button"
      class="flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
    >
      {{ item.label }}
      <UIcon name="i-lucide-chevron-down" class="size-4" />
    </button>

    <template #content>
      <div class="p-2 min-w-[14rem] flex flex-col gap-1">
        <NuxtLink
          v-for="child in item.children"
          :key="child.label"
          :to="child.to"
          :target="child.external ? '_blank' : undefined"
          :rel="child.external ? 'noopener noreferrer' : undefined"
          class="px-3 py-2 rounded text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          {{ child.label }}
        </NuxtLink>
      </div>
    </template>
  </UPopover>
</template>
