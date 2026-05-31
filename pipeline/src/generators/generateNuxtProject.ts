import fs from 'fs-extra'
import path from 'node:path'
import { PATHS } from '../lib/paths.js'
import { ui } from '../lib/logger.js'
import type { ScrapeResult, PageScraped } from '../types.js'

interface GenerateOptions {
  template: string         // 'local-business'
  projectRoot: string      // /abs/path/to/projects/2026/05/zatoka-gondoli
  scrape: ScrapeResult
  brand?: string
  contactEmail?: string
  contactPhone?: string
  address?: string
  socials?: Array<{ platform: string; url: string; icon?: string }>
  mapEmbedUrl?: string
  mood?: string
  primaryColor?: string  // Tailwind palette name
  accentColor?: string
  neutralColor?: string
}

/**
 * Kopiuje template do projects/.../02-src/ i wstawia treść + konfigurację.
 *
 * Co robi:
 * 1. Kopiuje templates/<template>/ → 02-src/ (z wykluczeniem node_modules, .nuxt, dist)
 * 2. Generuje site.config.ts z danych klienta
 * 3. Generuje content/*.md z scraped pages (treść 1:1)
 * 4. Aktualizuje design-tokens.ts z preferencjami mood/kolor
 * 5. Aktualizuje nuxt.config.ts (preset: netlify, site.url)
 */
export async function generateNuxtProject(opts: GenerateOptions): Promise<void> {
  const templateRoot = path.join(PATHS.templates, opts.template)
  const targetSrc = path.join(opts.projectRoot, '02-src')

  if (!(await fs.pathExists(templateRoot))) {
    throw new Error(`Template not found: ${templateRoot}`)
  }

  ui.kv('template', opts.template)
  ui.kv('target', path.relative(PATHS.root, targetSrc))

  // 1. Wyczyść target i skopiuj template
  await fs.emptyDir(targetSrc)
  await fs.copy(templateRoot, targetSrc, {
    filter: (src) => {
      const base = path.basename(src)
      return !['node_modules', '.nuxt', '.output', 'dist', '.data'].includes(base)
    },
  })
  ui.success('Template copied to 02-src/')

  // 2. site.config.ts
  const siteConfig = buildSiteConfig(opts)
  await fs.writeFile(path.join(targetSrc, 'site.config.ts'), siteConfig, 'utf-8')
  ui.success('site.config.ts generated')

  // 3. design-tokens.ts (override per project)
  if (opts.mood || opts.primaryColor) {
    const tokens = buildDesignTokens(opts)
    await fs.writeFile(path.join(targetSrc, 'design-tokens.ts'), tokens, 'utf-8')
    ui.success('design-tokens.ts customized')
  }

  // 4. content/ — wstaw treść scraped 1:1
  await generateContent(targetSrc, opts.scrape)
  ui.success(`content/ filled with ${opts.scrape.pages.length} pages`)

  // 5. nuxt.config.ts — patch preset + site url
  await patchNuxtConfig(targetSrc, opts)
  ui.success('nuxt.config.ts patched (preset: netlify)')

  // 6. package.json — rename to site-<slug>
  await patchPackageJson(targetSrc, opts.projectRoot)
  ui.success('package.json renamed')
}

// ============================================================
// Helpers
// ============================================================

function buildSiteConfig(opts: GenerateOptions): string {
  const nav = inferNavigation(opts.scrape)
  const lines: string[] = []
  lines.push("/**")
  lines.push(" * site.config.ts — GENEROWANE przez `fw generate`.")
  lines.push(" * Bezpieczne do edycji ręcznej, ale kolejny `fw generate` nadpisze.")
  lines.push(" */")
  lines.push("")
  lines.push("import type { SiteConfig } from './site.config.types'")
  lines.push("")
  lines.push("const config: SiteConfig = {")
  lines.push(`  brand: ${JSON.stringify(opts.brand || 'Brand')},`)
  lines.push(`  tagline: undefined,`)
  lines.push(`  url: ${JSON.stringify(opts.scrape.source_url)},`)
  lines.push(`  language: 'pl',`)
  lines.push("")
  lines.push("  nav: " + JSON.stringify(nav, null, 2).replace(/\n/g, '\n  ') + ",")
  lines.push("")
  if (opts.brand) {
    lines.push("  headerCta: { label: 'Kontakt', to: '/kontakt' },")
    lines.push("")
  }
  lines.push("  contact: {")
  if (opts.address) lines.push(`    address: ${JSON.stringify(opts.address)},`)
  if (opts.contactPhone) lines.push(`    phone: ${JSON.stringify(opts.contactPhone)},`)
  if (opts.contactEmail) lines.push(`    email: ${JSON.stringify(opts.contactEmail)},`)
  if (opts.mapEmbedUrl) lines.push(`    mapEmbedUrl: ${JSON.stringify(opts.mapEmbedUrl)},`)
  lines.push("  },")
  lines.push("")
  if (opts.socials?.length) {
    lines.push("  socials: [")
    opts.socials.forEach(s => {
      lines.push(`    { platform: ${JSON.stringify(s.platform)}, url: ${JSON.stringify(s.url)}, icon: ${JSON.stringify(s.icon || socialIcon(s.platform))} },`)
    })
    lines.push("  ],")
  }
  lines.push("")
  lines.push("  business: { type: 'LocalBusiness' },")
  lines.push("}")
  lines.push("")
  lines.push("export default config")
  lines.push("")
  return lines.join('\n')
}

function buildDesignTokens(opts: GenerateOptions): string {
  return `/**
 * Design tokens dla tego projektu (generowane przez \`fw generate\`).
 * Definicje typów: ./design-tokens.types.ts
 */
import type { DesignTokens } from './design-tokens.types'

const tokens: DesignTokens = {
  colors: {
    primary: ${JSON.stringify(opts.primaryColor || 'blue')},
    accent: ${JSON.stringify(opts.accentColor || 'amber')},
    neutral: ${JSON.stringify(opts.neutralColor || 'slate')},
  },
  typography: {
    fontHeading: 'Manrope',
    fontBody: 'Inter',
    scale: 'modular-1.25',
  },
  radius: 'md',
  shadow: 'subtle',
  spacing: 'comfortable',
  mood: ${JSON.stringify(opts.mood || 'trustworthy')},
}

export default tokens
`
}

function inferNavigation(scrape: ScrapeResult): Array<{ label: string; to: string; external?: boolean }> {
  // Grupuj podstrony, buduj prostą flat nav (każda podstrona = jeden item).
  // Jeśli paths są zagnieżdżone (/oferta/kajaki, /oferta/motorowki) → grupuj jako submenu.
  const groups = new Map<string, PageScraped[]>()

  scrape.pages.forEach(p => {
    const parts = p.path.split('/').filter(Boolean)
    const top = parts[0] || ''
    if (!groups.has(top)) groups.set(top, [])
    groups.get(top)!.push(p)
  })

  const nav: Array<{ label: string; to: string; external?: boolean; children?: unknown[] }> = []

  // Strona główna
  nav.push({ label: 'Start', to: '/' })

  groups.forEach((pages, top) => {
    if (!top) return  // root już dodany

    const topPage = pages.find(p => p.path === `/${top}`)
    const subPages = pages.filter(p => p.path !== `/${top}`)

    if (subPages.length > 1) {
      // Submenu
      nav.push({
        label: capitalize(topPage?.title || top),
        to: `/${top}`,
        children: subPages.map(p => ({
          label: p.title || p.path.split('/').pop() || '',
          to: p.path,
        })),
      })
    } else {
      nav.push({
        label: capitalize(topPage?.title || top),
        to: `/${top}`,
      })
    }
  })

  return nav.slice(0, 8) as Array<{ label: string; to: string; external?: boolean }>
}

function capitalize(s: string): string {
  if (!s) return ''
  return s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ')
}

function socialIcon(platform: string): string {
  const lower = platform.toLowerCase()
  if (lower.includes('facebook')) return 'i-simple-icons-facebook'
  if (lower.includes('instagram')) return 'i-simple-icons-instagram'
  if (lower.includes('twitter') || lower.includes('x.com')) return 'i-simple-icons-x'
  if (lower.includes('linkedin')) return 'i-simple-icons-linkedin'
  if (lower.includes('youtube')) return 'i-simple-icons-youtube'
  if (lower.includes('tiktok')) return 'i-simple-icons-tiktok'
  return 'i-lucide-link'
}

async function generateContent(targetSrc: string, scrape: ScrapeResult): Promise<void> {
  const contentDir = path.join(targetSrc, 'content')
  await fs.emptyDir(contentDir)

  for (const page of scrape.pages) {
    const fileName = pageToFileName(page.path)
    const filePath = path.join(contentDir, fileName)
    await fs.ensureDir(path.dirname(filePath))

    const frontmatter: Record<string, unknown> = {
      title: page.title || 'Strona',
    }
    if (page.description) frontmatter.description = page.description

    const fm = Object.entries(frontmatter)
      .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
      .join('\n')

    const content = `---\n${fm}\n---\n\n${page.markdown.trim()}\n`
    await fs.writeFile(filePath, content, 'utf-8')
  }
}

function pageToFileName(urlPath: string): string {
  // / → index.md
  // /uslugi → uslugi.md
  // /uslugi/myjnia → uslugi/myjnia.md
  if (urlPath === '/' || urlPath === '') return 'index.md'
  const clean = urlPath.replace(/^\/|\/$/g, '')
  return `${clean}.md`
}

async function patchNuxtConfig(targetSrc: string, opts: GenerateOptions): Promise<void> {
  const configPath = path.join(targetSrc, 'nuxt.config.ts')
  let content = await fs.readFile(configPath, 'utf-8')

  // Zamień preset z 'static' na 'netlify'
  content = content.replace(
    /preset:\s*['"]static['"]/,
    `preset: 'netlify'`
  )

  // Zamień site.url
  content = content.replace(
    /url:\s*['"]https:\/\/example\.com['"]/,
    `url: ${JSON.stringify(opts.scrape.source_url)}`
  )

  // Zamień site.name
  if (opts.brand) {
    content = content.replace(
      /name:\s*['"]Local Business['"]/,
      `name: ${JSON.stringify(opts.brand)}`
    )
  }

  await fs.writeFile(configPath, content, 'utf-8')
}

async function patchPackageJson(targetSrc: string, projectRoot: string): Promise<void> {
  const pkgPath = path.join(targetSrc, 'package.json')
  if (!(await fs.pathExists(pkgPath))) return

  const pkg = await fs.readJson(pkgPath)
  const slug = path.basename(projectRoot)
  pkg.name = `site-${slug}`
  pkg.version = '0.1.0'
  // Remove workspace specifics — to teraz standalone projekt
  delete pkg.workspaces

  // Pnpm config — wymagane dla native bindings (better-sqlite3)
  pkg.pnpm = {
    onlyBuiltDependencies: [
      'better-sqlite3',
      '@parcel/watcher',
      'esbuild',
    ],
  }

  await fs.writeJson(pkgPath, pkg, { spaces: 2 })

  // .npmrc — wymusza standalone install (poza workspace FutureWeb)
  const npmrcPath = path.join(targetSrc, '.npmrc')
  await fs.writeFile(
    npmrcPath,
    `# Generated by FutureWeb \`fw generate\`\n` +
      `# Wymusza standalone behavior, niezależnie od miejsca w drzewie katalogów.\n` +
      `ignore-workspace-root-check=true\n` +
      `link-workspace-packages=false\n` +
      `prefer-workspace-packages=false\n`,
    'utf-8'
  )
}
