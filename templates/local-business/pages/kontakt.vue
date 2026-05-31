<script setup lang="ts">
useSiteSeo({
  title: 'Kontakt',
  description: 'Skontaktuj się z nami — telefon, email, adres, godziny otwarcia.',
})
useLocalBusinessJsonLd()

const { data: page } = await useAsyncData('contact', () =>
  queryCollection('content').path('/kontakt').first()
)
</script>

<template>
  <div>
    <section class="section bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div class="container-page max-w-3xl text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {{ page?.title || 'Kontakt' }}
        </h1>
        <p v-if="page?.description" class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          {{ page.description }}
        </p>
      </div>
    </section>

    <ContactSection show-hours show-map />

    <section class="section">
      <div class="container-page max-w-3xl">
        <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 md:p-10">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Napisz do nas
          </h2>
          <p class="text-gray-600 dark:text-gray-400 mb-8">
            Wypełnij formularz, odpowiemy najszybciej jak to możliwe.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  </div>
</template>
