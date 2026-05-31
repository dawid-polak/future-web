<script setup lang="ts">
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2, 'Podaj imię (min. 2 znaki)'),
  email: z.string().email('Nieprawidłowy email'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Wiadomość za krótka (min. 10 znaków)'),
})

type Form = z.output<typeof schema>

const state = reactive<Partial<Form>>({
  name: '',
  email: '',
  phone: '',
  message: '',
})

const submitted = ref(false)
const submitting = ref(false)
const errorMsg = ref<string | null>(null)

async function onSubmit() {
  submitting.value = true
  errorMsg.value = null

  try {
    const formData = new FormData()
    formData.append('form-name', 'contact')
    Object.entries(state).forEach(([k, v]) => formData.append(k, String(v ?? '')))

    // Netlify Forms — POST do "/"
    const isDev = import.meta.dev
    if (isDev) {
      // Local dev — Netlify Forms nie działa, symuluj sukces
      await new Promise(r => setTimeout(r, 600))
    } else {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as never).toString(),
      })
    }

    submitted.value = true
    // Reset form
    state.name = ''
    state.email = ''
    state.phone = ''
    state.message = ''
  } catch (err) {
    errorMsg.value = err instanceof Error ? err.message : 'Wystąpił błąd podczas wysyłki'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div v-if="submitted" class="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-xl p-6 md:p-8 text-center">
    <UIcon name="i-lucide-check-circle-2" class="size-12 mx-auto mb-3 text-green-600 dark:text-green-400" />
    <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Wiadomość wysłana</h3>
    <p class="text-gray-600 dark:text-gray-400">Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.</p>
    <UButton class="mt-4" variant="ghost" @click="submitted = false">Wyślij kolejną</UButton>
  </div>

  <UForm
    v-else
    :schema="schema"
    :state="state"
    class="space-y-5"
    name="contact"
    data-netlify="true"
    netlify-honeypot="bot-field"
    @submit="onSubmit"
  >
    <!-- Netlify form-name -->
    <input type="hidden" name="form-name" value="contact" />
    <!-- Honeypot -->
    <p hidden>
      <label>Nie wypełniaj: <input name="bot-field" /></label>
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <UFormField label="Imię i nazwisko" name="name" required>
        <UInput v-model="state.name" placeholder="Jan Kowalski" autocomplete="name" />
      </UFormField>

      <UFormField label="Email" name="email" required>
        <UInput v-model="state.email" type="email" placeholder="jan@example.pl" autocomplete="email" />
      </UFormField>
    </div>

    <UFormField label="Telefon (opcjonalnie)" name="phone">
      <UInput v-model="state.phone" type="tel" placeholder="+48 600 000 000" autocomplete="tel" />
    </UFormField>

    <UFormField label="Wiadomość" name="message" required>
      <UTextarea v-model="state.message" :rows="6" placeholder="W czym możemy pomóc?" />
    </UFormField>

    <p v-if="errorMsg" class="text-sm text-red-600 dark:text-red-400">{{ errorMsg }}</p>

    <UButton
      type="submit"
      size="lg"
      color="primary"
      :loading="submitting"
      :disabled="submitting"
      trailing-icon="i-lucide-send"
    >
      Wyślij wiadomość
    </UButton>

    <p class="text-xs text-gray-500 dark:text-gray-400">
      Wysyłając wiadomość, akceptujesz <NuxtLink to="/polityka-prywatnosci" class="underline">politykę prywatności</NuxtLink>.
    </p>
  </UForm>
</template>
