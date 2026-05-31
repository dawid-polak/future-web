import { defineCommand } from 'citty'
import fs from 'fs-extra'
import path from 'node:path'
import { resolveProjectPath } from '../lib/project.js'
import { projectFilePaths, PATHS } from '../lib/paths.js'
import { setProjectStatus, getProject } from '../lib/registry.js'
import { ui } from '../lib/logger.js'
import { generateNuxtProject } from '../generators/generateNuxtProject.js'
import { ScrapeResultSchema } from '../types.js'

export const generateCommand = defineCommand({
  meta: {
    name: 'generate',
    description: 'Generuje kod Nuxt 3 z templatu + scraped content',
  },
  args: {
    project: {
      type: 'positional',
      description: 'Slug projektu lub ścieżka',
      required: true,
    },
    template: {
      type: 'string',
      description: 'Template do użycia',
      default: 'local-business',
    },
    mood: {
      type: 'string',
      description: 'Mood designu (trustworthy/bold/warm/editorial/playful/minimal)',
      required: false,
    },
    primary: {
      type: 'string',
      description: 'Primary color (Tailwind palette: blue/red/emerald/...)',
      required: false,
    },
    accent: {
      type: 'string',
      description: 'Accent color',
      required: false,
    },
    brand: {
      type: 'string',
      description: 'Brand name (override z scrape jeśli inny)',
      required: false,
    },
  },
  async run({ args }) {
    const projectRoot = await resolveProjectPath(args.project)
    const paths = projectFilePaths(projectRoot)
    const slug = path.basename(projectRoot)

    ui.banner(`Generate: ${slug}`)

    // Wczytaj scrape
    if (!(await fs.pathExists(paths.inputScrape))) {
      throw new Error(`scrape.json missing. Run 'fw scrape ${slug}' first.`)
    }
    const scrapeRaw = await fs.readJson(paths.inputScrape)
    const scrape = ScrapeResultSchema.parse(scrapeRaw)
    ui.kv('pages', scrape.pages.length)

    // Brand: priorytet → flag --brand → home page title → brief → slug
    const homeTitle = scrape.pages.find(p => p.path === '/')?.title?.trim()
    const briefBrand = extractBrandFromBrief(paths.inputBrief)
    const brand = args.brand
      || (homeTitle && homeTitle.length < 60 ? homeTitle : undefined)
      || (briefBrand && !briefBrand.startsWith('-') ? briefBrand : undefined)
      || slug

    await generateNuxtProject({
      template: args.template,
      projectRoot,
      scrape,
      brand,
      mood: args.mood,
      primaryColor: args.primary,
      accentColor: args.accent,
    })

    // Update registry
    const project = await getProject(slug)
    if (project) {
      project.template = args.template
      if (args.mood) project.mood = args.mood
      await setProjectStatus(slug, 'generated')
    }

    ui.banner('Generated')
    ui.info(`Code in: ${path.relative(PATHS.root, paths.src)}`)
    ui.info(`Test locally: cd ${path.relative(process.cwd(), paths.src)} && pnpm install && pnpm dev`)
  },
})

function extractBrandFromBrief(briefPath: string): string | undefined {
  try {
    if (!fs.existsSync(briefPath)) return undefined
    const content = fs.readFileSync(briefPath, 'utf-8')
    // Match "Imię/nazwa firmy: <value>" gdzie value nie zaczyna się od "-" (markdown bullet)
    const match = content.match(/Imię\/nazwa firmy:\s*([^\n-][^\n]*)/i)
    const value = match?.[1]?.trim()
    return value && !value.startsWith('-') ? value : undefined
  } catch {
    return undefined
  }
}
