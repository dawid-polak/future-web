<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

const handleError = () => clearError({ redirect: '/' })

useSiteSeo({ title: 'Błąd' })
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
    <div class="text-center max-w-lg">
      <div class="text-8xl md:text-9xl font-bold text-primary-600 dark:text-primary-400 mb-4">
        {{ error.statusCode }}
      </div>
      <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
        {{ error.statusCode === 404 ? 'Nie znaleziono strony' : 'Wystąpił błąd' }}
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-8">
        {{ error.statusCode === 404
          ? 'Strona której szukasz nie istnieje lub została przeniesiona.'
          : 'Coś poszło nie tak. Spróbuj ponownie lub wróć na stronę główną.' }}
      </p>
      <UButton size="lg" color="primary" @click="handleError">
        Wróć na stronę główną
      </UButton>
    </div>
  </div>
</template>
