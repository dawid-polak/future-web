# Playbook: Netlify Forms

Formularz kontaktowy bez backendu. Działa od ręki po deploy na Netlify.

## Setup w Nuxt

Komponent `ContactForm.vue`:

```vue
<script setup lang="ts">
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2, 'Podaj imię'),
  email: z.string().email('Nieprawidłowy email'),
  message: z.string().min(10, 'Wiadomość za krótka'),
  // honeypot — bot wypełni, człowiek nie:
  'bot-field': z.string().optional(),
})

type Form = z.infer<typeof schema>

const state = reactive<Form>({
  name: '',
  email: '',
  message: '',
})

const submitted = ref(false)

async function onSubmit() {
  const formData = new FormData()
  formData.append('form-name', 'contact')
  Object.entries(state).forEach(([k, v]) => formData.append(k, v as string))

  await $fetch('/', { method: 'POST', body: formData })
  submitted.value = true
}
</script>

<template>
  <UForm :schema :state @submit="onSubmit" name="contact" data-netlify="true" netlify-honeypot="bot-field">
    <!-- Hidden inputs dla Netlify Forms detection -->
    <input type="hidden" name="form-name" value="contact" />
    <p hidden><label>Nie wypełniaj: <input name="bot-field" /></label></p>

    <UFormField label="Imię" name="name" required>
      <UInput v-model="state.name" />
    </UFormField>

    <UFormField label="Email" name="email" required>
      <UInput v-model="state.email" type="email" />
    </UFormField>

    <UFormField label="Wiadomość" name="message" required>
      <UTextarea v-model="state.message" :rows="5" />
    </UFormField>

    <UButton type="submit">Wyślij</UButton>

    <p v-if="submitted">Dziękujemy! Odezwiemy się.</p>
  </UForm>
</template>
```

## Netlify wykrywa formularz automatycznie

Wystarczy że w buildzie jest plik HTML z `data-netlify="true"`. Netlify parsuje go w trakcie deploy i tworzy inbox.

**Ale**: SSR/SPA czasem nie generuje statycznego HTML formularza. Trzeba dodać **static HTML form** w `public/__forms.html`:

```html
<!-- public/__forms.html -->
<!DOCTYPE html>
<html>
<body>
  <form name="contact" netlify netlify-honeypot="bot-field" hidden>
    <input type="text" name="name" />
    <input type="email" name="email" />
    <textarea name="message"></textarea>
    <input name="bot-field" />
  </form>
</body>
</html>
```

Netlify parsuje to przy deploy, tworzy inbox, a faktyczne posty z dynamic formularza trafiają tam normalnie.

## Notyfikacje

Netlify UI → Forms → Settings → Notifications:
- Email do klienta (`jan@warsztat.pl`) na każde submission
- Slack webhook (opcjonalnie)

## Spam protection

- **Honeypot field** (`netlify-honeypot="bot-field"`) — ukryty, bot wypełni
- **reCAPTCHA** — `data-netlify-recaptcha="true"` + Site Key (gdy spam)
- **Hcaptcha** — alternatywa, lepsza privacy

W MVP: tylko honeypot. reCAPTCHA dodajemy gdy realnie spam się pojawi.

## Limity (Netlify free tier)

- 100 submissions/mc na cały site
- Powyżej: $19/mc za 1000 submissions

Przy małych stronach lokalnych usług — wystarczy z naddatkiem.

## Pułapki

- **Localhost nie wyśle nic** — Netlify Forms działa TYLKO po deploy. W dev formularz waliduje ale POST do "/" się nie zarejestruje.
- **Trailing slash w action** — czasem powoduje 404. Trzymaj `action="/"`.
- **CSRF tokens** — Netlify Forms nie wymaga, bo używa origin matching.

## Co NIE w MVP

- ❌ Custom backend (server route Nuxt) — gdy klient potrzebuje logiki (zapis do Supabase, mail przez Resend) — dorzucamy później jako alternatywa
- ❌ Multi-step forms — dla MVP simple jest OK
- ❌ File uploads — Netlify Forms wspiera (do 8MB), ale na razie nie używamy
