import { defineCommand } from 'citty'
import fs from 'fs-extra'
import path from 'node:path'
import { resolveProjectPath } from '../lib/project.js'
import { projectFilePaths } from '../lib/paths.js'
import { ui } from '../lib/logger.js'
import { ScrapeResultSchema } from '../types.js'

export const qaCommand = defineCommand({
  meta: {
    name: 'qa',
    description: 'QA: sprawdza zgodność wygenerowanej strony z scraped content (1:1 treści)',
  },
  args: {
    project: {
      type: 'positional',
      description: 'Slug projektu lub ścieżka',
      required: true,
    },
  },
  async run({ args }) {
    const projectRoot = await resolveProjectPath(args.project)
    const paths = projectFilePaths(projectRoot)
    const slug = path.basename(projectRoot)

    ui.banner(`QA: ${slug}`)

    // Wczytaj scrape
    if (!(await fs.pathExists(paths.inputScrape))) {
      throw new Error(`scrape.json missing.`)
    }
    const scrape = ScrapeResultSchema.parse(await fs.readJson(paths.inputScrape))

    // 1. Czy 02-src istnieje?
    if (!(await fs.pathExists(paths.src))) {
      ui.error(`02-src/ missing — run 'fw generate ${slug}' first`)
      process.exit(1)
    }
    ui.success('02-src/ exists')

    // 2. Czy każda scraped page ma odpowiadający plik content/*.md?
    const contentDir = path.join(paths.src, 'content')
    if (!(await fs.pathExists(contentDir))) {
      ui.error('content/ missing in 02-src/')
      process.exit(1)
    }

    let missingPages = 0
    let presentPages = 0

    for (const page of scrape.pages) {
      const expectedFile = pageToFile(contentDir, page.path)
      if (await fs.pathExists(expectedFile)) {
        presentPages++

        // Sprawdź czy treść jest obecna (heurystyka: pierwsze 50 znaków markdown)
        const generated = await fs.readFile(expectedFile, 'utf-8')
        const snippet = page.markdown.trim().slice(0, 50)
        if (snippet && !generated.includes(snippet.slice(0, 20))) {
          ui.warn(`${page.path}: treść może być zmodyfikowana`)
        }
      } else {
        ui.error(`${page.path}: brak pliku ${path.relative(paths.src, expectedFile)}`)
        missingPages++
      }
    }

    ui.kv('pages present', presentPages)
    ui.kv('pages missing', missingPages)

    // 3. Sprawdź obecność kluczowych plików
    const requiredFiles = [
      'package.json',
      'nuxt.config.ts',
      'app.config.ts',
      'site.config.ts',
      'design-tokens.ts',
      'app.vue',
      'pages/index.vue',
      'pages/kontakt.vue',
      'pages/[...slug].vue',
    ]

    let missingFiles = 0
    for (const file of requiredFiles) {
      const full = path.join(paths.src, file)
      if (await fs.pathExists(full)) {
        ui.success(file)
      } else {
        ui.error(`MISSING: ${file}`)
        missingFiles++
      }
    }

    // 4. Sprawdź package.json
    const pkg = await fs.readJson(path.join(paths.src, 'package.json'))
    if (pkg.name === `site-${slug}`) {
      ui.success(`package.json: name = site-${slug}`)
    } else {
      ui.warn(`package.json: name = ${pkg.name} (expected site-${slug})`)
    }

    // 5. Końcowy raport
    ui.banner('QA Report')
    ui.kv('pages 1:1', `${presentPages}/${scrape.pages.length}`)
    ui.kv('required files', `${requiredFiles.length - missingFiles}/${requiredFiles.length}`)

    if (missingPages > 0 || missingFiles > 0) {
      ui.error(`QA FAILED: ${missingPages} pages, ${missingFiles} files missing`)
      process.exit(1)
    } else {
      ui.success('QA PASSED')
    }
  },
})

function pageToFile(contentDir: string, urlPath: string): string {
  if (urlPath === '/' || urlPath === '') return path.join(contentDir, 'index.md')
  const clean = urlPath.replace(/^\/|\/$/g, '')
  return path.join(contentDir, `${clean}.md`)
}
