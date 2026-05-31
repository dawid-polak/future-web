# Playbook: Supabase Auth + Nuxt

> **Status MVP**: stub. Pełna implementacja w fazie 1 gdy realny klient będzie potrzebował panelu użytkownika.

## Dlaczego Supabase

- Free tier 50k MAU (klient niczego nie płaci na start)
- Postgres baza w cenie (przyda się dla customer data)
- Native moduł Nuxt: `@nuxtjs/supabase`
- Integracja ze Stripe webhook'ami (Edge Functions)

## Setup

```bash
pnpm add @nuxtjs/supabase
```

`nuxt.config.ts`:
```ts
export default defineNuxtConfig({
  modules: ['@nuxtjs/supabase'],
  supabase: {
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      exclude: ['/', '/o-nas', '/kontakt', '/uslugi/*'],
    },
  },
})
```

`.env.local`:
```
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI...
```

## Login form

```vue
<script setup lang="ts">
const supabase = useSupabaseClient()
const email = ref('')
const password = ref('')

async function login() {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value,
  })
  if (error) return alert(error.message)
  await navigateTo('/account')
}
</script>

<template>
  <form @submit.prevent="login">
    <UInput v-model="email" type="email" />
    <UInput v-model="password" type="password" />
    <UButton type="submit">Zaloguj</UButton>
  </form>
</template>
```

## Protected pages

```vue
<script setup>
definePageMeta({ middleware: 'auth' })
const user = useSupabaseUser()
</script>

<template>
  <div>Witaj, {{ user.email }}</div>
</template>
```

## Social login (Google, Facebook)

W Supabase Dashboard → Auth → Providers — włącz Google/Facebook, podaj OAuth credentials.

```ts
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: { redirectTo: `${origin}/confirm` },
})
```

## TODO (faza 1)

- [ ] Pełen przykład sign-up / sign-in / forgot password
- [ ] Email magic link
- [ ] User profile management
- [ ] Row Level Security (RLS) policies
- [ ] Integracja ze Stripe (customer ID w `auth.users.user_metadata`)
- [ ] Server-side rendering protected pages
- [ ] Logout flow
