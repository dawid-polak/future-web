/**
 * Centralne typy używane w całym pipeline.
 */

import { z } from 'zod'

// =========================================================================
// REGISTRY — projekty w `registry.json`
// =========================================================================

export const ProjectStatusSchema = z.enum([
  'created',         // utworzony folder, brief jest
  'scraped',         // scrape gotowy
  'analyzed',        // template wybrany
  'designed',        // tokens + moodboard gotowe
  'generated',       // kod Nuxt wygenerowany
  'qa-passed',       // QA OK
  'github-pushed',   // repo utworzone i pushed
  'deployed',        // live na Netlify
  'archived',        // zakończony, klient odebrał
])

export type ProjectStatus = z.infer<typeof ProjectStatusSchema>

export const ProjectSchema = z.object({
  slug: z.string(),                              // 'zatoka-gondoli'
  path: z.string(),                              // 'projects/2026/05/zatoka-gondoli'
  url_source: z.string().url().optional(),       // URL starej strony
  url_target: z.string().url().optional(),       // docelowa domena
  template: z.string().optional(),               // 'local-business'
  mood: z.string().optional(),                   // 'trustworthy', 'bold', ...
  status: ProjectStatusSchema,
  github_url: z.string().url().optional(),
  netlify_url: z.string().url().optional(),
  tags: z.array(z.string()).default([]),         // ['rental', 'water-sports', 'pl-wroclaw']
  created_at: z.string(),                        // ISO
  updated_at: z.string(),                        // ISO
  deployed_at: z.string().optional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const RegistrySchema = z.object({
  version: z.literal(1),
  projects: z.array(ProjectSchema),
})

export type Registry = z.infer<typeof RegistrySchema>

// =========================================================================
// BRIEF — `00-input/brief.md` frontmatter
// =========================================================================

export const ContentChangeSchema = z.object({
  type: z.enum(['change', 'add', 'remove', 'move']),
  from: z.string().optional(),
  to: z.string().optional(),
  where: z.string().optional(),
  what: z.string().optional(),
})

export const BriefSchema = z.object({
  client: z.object({
    name: z.string(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
  }),
  goal: z.string().optional(),
  source_url: z.string().url(),
  target_domain: z.string().optional(),
  contact_email: z.string().email().optional(),
  contact_phone: z.string().optional(),
  address: z.string().optional(),
  google_maps_url: z.string().url().optional(),
  socials: z.array(z.object({
    platform: z.string(),
    url: z.string().url(),
  })).optional(),
  content_changes: z.array(ContentChangeSchema).default([]),
  preferred_template: z.string().optional(),
  preferred_mood: z.string().optional(),
  needs_form: z.boolean().optional(),
  needs_payments: z.boolean().optional(),
  needs_auth: z.boolean().optional(),
  needs_blog: z.boolean().optional(),
  notes: z.string().optional(),
})

export type Brief = z.infer<typeof BriefSchema>

// =========================================================================
// SCRAPED CONTENT — `00-input/`
// =========================================================================

export const PageScrapedSchema = z.object({
  url: z.string(),
  path: z.string(),                              // '/uslugi/myjnia'
  title: z.string().optional(),
  description: z.string().optional(),
  markdown: z.string(),
  meta: z.record(z.string(), z.unknown()).optional(),
  links: z.array(z.string()).optional(),
  images: z.array(z.object({
    src: z.string(),
    alt: z.string().optional(),
  })).optional(),
})

export type PageScraped = z.infer<typeof PageScrapedSchema>

export const ScrapeResultSchema = z.object({
  source_url: z.string().url(),
  scraped_at: z.string(),
  pages: z.array(PageScrapedSchema),
  scraper: z.enum(['firecrawl', 'playwright', 'manual']),
})

export type ScrapeResult = z.infer<typeof ScrapeResultSchema>
