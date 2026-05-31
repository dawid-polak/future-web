<script setup lang="ts">
// Default site meta — projekty mogą nadpisać przez `useSeoMeta` w pages/
useHead({
  htmlAttrs: { lang: 'pl' },
})
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <Header />
    <main>
      <NuxtPage />
    </main>
    <Footer />
  </UApp>
</template>
