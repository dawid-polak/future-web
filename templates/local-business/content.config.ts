import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const ctaSchema = z.object({
  label: z.string(),
  to: z.string(),
  variant: z.enum(['solid', 'outline']).optional(),
  external: z.boolean().optional(),
})

const featureSchema = z.object({
  icon: z.string().optional(),
  label: z.string(),
})

const productSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  to: z.string().optional(),
  price: z.string().optional(),
  badge: z.string().optional(),
  features: z.array(featureSchema).optional(),
})

const statSchema = z.object({
  value: z.union([z.string(), z.number()]),
  label: z.string(),
  suffix: z.string().optional(),
  icon: z.string().optional(),
})

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        image: z.string().optional(),

        hero: z.object({
          eyebrow: z.string().optional(),
          title: z.string(),
          subtitle: z.string().optional(),
          primaryCta: ctaSchema.optional(),
          secondaryCta: ctaSchema.optional(),
          image: z.string().optional(),
          imageAlt: z.string().optional(),
        }).optional(),

        stats: z.object({
          title: z.string().optional(),
          subtitle: z.string().optional(),
          items: z.array(statSchema),
        }).optional(),

        products: z.object({
          title: z.string().optional(),
          subtitle: z.string().optional(),
          items: z.array(productSchema),
          columns: z.union([z.literal(2), z.literal(3), z.literal(4)]).optional(),
        }).optional(),

        externalCta: z.object({
          title: z.string(),
          description: z.string().optional(),
          href: z.string(),
          cta: z.string(),
          icon: z.string().optional(),
          variant: z.enum(['primary', 'subtle']).optional(),
        }).optional(),

        contactTitle: z.string().optional(),
        contactSubtitle: z.string().optional(),
      }),
    }),
  },
})
