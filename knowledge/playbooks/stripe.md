# Playbook: Stripe Checkout + Customer Portal

> **Status MVP**: stub. Pełna implementacja w fazie 1 gdy realny klient będzie potrzebował płatności.

## Dlaczego Checkout + Portal a nie custom UI

- **PCI compliance** out-of-the-box (Stripe hostuje)
- Zero pracy z form'ami płatności
- Zarządzanie subskrypcjami przez Customer Portal (Stripe hostuje)
- Webhook handler w Nuxt server route do potwierdzenia płatności

## Setup

```bash
pnpm add stripe @stripe/stripe-js
```

`.env.local`:
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID=price_...
```

## Server routes

`server/api/stripe/checkout.post.ts`:
```ts
import Stripe from 'stripe'

export default defineEventHandler(async (event) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
  const body = await readBody(event)

  const session = await stripe.checkout.sessions.create({
    mode: 'payment', // or 'subscription'
    line_items: [{ price: body.priceId, quantity: 1 }],
    success_url: `${getRequestURL(event).origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${getRequestURL(event).origin}/cancel`,
  })

  return { url: session.url }
})
```

`server/api/stripe/webhook.post.ts`:
```ts
import Stripe from 'stripe'

export default defineEventHandler(async (event) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
  const sig = getHeader(event, 'stripe-signature')!
  const body = await readRawBody(event)

  const stripeEvent = stripe.webhooks.constructEvent(
    body!, sig, process.env.STRIPE_WEBHOOK_SECRET!
  )

  switch (stripeEvent.type) {
    case 'checkout.session.completed':
      // → zapisz do DB, wyślij email klienta
      break
    case 'customer.subscription.deleted':
      // → unsubscribe logic
      break
  }

  return { received: true }
})
```

## Frontend — przycisk Checkout

```vue
<script setup>
async function buy(priceId: string) {
  const { url } = await $fetch('/api/stripe/checkout', {
    method: 'POST',
    body: { priceId },
  })
  window.location.href = url
}
</script>

<template>
  <UButton @click="buy('price_xyz')">Kup</UButton>
</template>
```

## Customer Portal — generowanie linku

```ts
// server/api/stripe/portal.post.ts
const portalSession = await stripe.billingPortal.sessions.create({
  customer: customerId,
  return_url: `${origin}/account`,
})
return { url: portalSession.url }
```

## TODO (faza 1)

- [ ] Pełen end-to-end example z bazą (Supabase)
- [ ] Multiple price tiers
- [ ] Promotion codes
- [ ] Tax calculation
- [ ] Invoice generation
- [ ] Test mode vs production routing
