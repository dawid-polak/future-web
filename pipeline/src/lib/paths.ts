import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Wszystkie ścieżki w repo. Single source of truth dla pipeline.
 */

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// pipeline/src/lib/paths.ts → root jest 3 poziomy wyżej
export const ROOT = path.resolve(__dirname, '../../..')

export const PATHS = {
  root: ROOT,
  knowledge: path.join(ROOT, 'knowledge'),
  templates: path.join(ROOT, 'templates'),
  projects: path.join(ROOT, 'projects'),
  active: path.join(ROOT, 'active'),
  fixtures: path.join(ROOT, 'fixtures'),
  registry: path.join(ROOT, 'registry.json'),
  envLocal: path.join(ROOT, '.env.local'),
} as const

/**
 * Buduje ścieżkę projektu w hierarchii chronologicznej.
 * `slug` musi być kebab-case ASCII.
 */
export function projectPath(slug: string, date: Date = new Date()): string {
  const year = String(date.getFullYear())
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return path.join(PATHS.projects, year, month, slug)
}

/**
 * Wyciąga slug z URL-a strony klienta.
 * @example "https://zatokagondoli.pl/" → "zatokagondoli"
 * @example "https://www.warsztat-kowalski.pl/oferta" → "warsztat-kowalski"
 */
export function urlToSlug(url: string): string {
  try {
    const u = new URL(url)
    const hostname = u.hostname.replace(/^www\./, '')
    const main = hostname.split('.')[0]
    return main
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
  } catch {
    return url.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')
  }
}

/**
 * Standardowe ścieżki wewnątrz projektu.
 */
export function projectFilePaths(projectRoot: string) {
  return {
    input: path.join(projectRoot, '00-input'),
    inputBrief: path.join(projectRoot, '00-input', 'brief.md'),
    inputContent: path.join(projectRoot, '00-input', 'content.md'),
    inputScrape: path.join(projectRoot, '00-input', 'scrape.json'),
    inputSitemap: path.join(projectRoot, '00-input', 'sitemap.json'),
    inputMeta: path.join(projectRoot, '00-input', 'meta.json'),
    inputRedirects: path.join(projectRoot, '00-input', 'redirects.txt'),
    inputImages: path.join(projectRoot, '00-input', 'images'),

    design: path.join(projectRoot, '01-design'),
    designChosen: path.join(projectRoot, '01-design', 'chosen-template.md'),
    designTokens: path.join(projectRoot, '01-design', 'tokens.ts'),
    designMoodboard: path.join(projectRoot, '01-design', 'moodboard.md'),

    src: path.join(projectRoot, '02-src'),

    deploy: path.join(projectRoot, '03-deploy'),
    deployNetlify: path.join(projectRoot, '03-deploy', 'netlify.toml'),
    deployEnv: path.join(projectRoot, '03-deploy', 'env.example'),
    deployDomain: path.join(projectRoot, '03-deploy', 'domain.md'),
    deployChecklist: path.join(projectRoot, '03-deploy', 'deploy-checklist.md'),

    decisions: path.join(projectRoot, 'DECISIONS.md'),
    retro: path.join(projectRoot, 'RETRO.md'),
  }
}
