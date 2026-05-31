import { defineCommand } from 'citty'
import fs from 'fs-extra'
import path from 'node:path'
import { FirecrawlScraper } from '../scrapers/FirecrawlScraper.js'
import { LocalFixtureScraper } from '../scrapers/LocalFixtureScraper.js'
import { PATHS, projectFilePaths } from '../lib/paths.js'
import { resolveProjectPath } from '../lib/project.js'
import { ui } from '../lib/logger.js'

export const scrapeCommand = defineCommand({
  meta: {
    name: 'scrape',
    description: 'Scrape starej strony klienta (Firecrawl lub fixture)',
  },
  args: {
    project: {
      type: 'positional',
      description: 'Slug projektu lub ścieżka',
      required: true,
    },
    url: {
      type: 'string',
      description: 'URL do scrapingu (jeśli inny niż w briefie)',
      required: false,
    },
    fixture: {
      type: 'string',
      description: 'Ścieżka do pliku fixture (zamiast Firecrawl) — np. fixtures/zatoka.../scrape.json',
      required: false,
    },
    'max-pages': {
      type: 'string',
      description: 'Limit podstron do scrapowania',
      default: '30',
    },
  },
  async run({ args }) {
    const projectRoot = await resolveProjectPath(args.project)
    const paths = projectFilePaths(projectRoot)

    ui.banner(`Scrape: ${path.relative(PATHS.root, projectRoot)}`)

    // Wybór scrapera
    const scraper = args.fixture
      ? new LocalFixtureScraper(args.fixture)
      : new FirecrawlScraper()

    ui.kv('scraper', scraper.name)

    // URL: argument > brief (TODO) > error
    const url = args.url
    if (!url && !args.fixture) {
      throw new Error('Provide --url or --fixture')
    }

    ui.info(`Scrapping ${url || args.fixture}...`)
    const result = await scraper.crawl(url ?? 'fixture://', {
      maxPages: parseInt(String(args['max-pages']), 10),
      onlyMainContent: true,
    })

    ui.kv('pages scraped', result.pages.length)

    // Zapis artefaktów
    await fs.ensureDir(paths.input)

    // 1. scrape.json (raw)
    await fs.writeJson(paths.inputScrape, result, { spaces: 2 })
    ui.success(`scrape.json (${result.pages.length} pages)`)

    // 2. content.md (human-friendly markdown ze wszystkimi stronami)
    const contentMd = buildContentMd(result)
    await fs.writeFile(paths.inputContent, contentMd, 'utf-8')
    ui.success(`content.md`)

    // 3. sitemap.json (struktura URL)
    const sitemap = result.pages.map(p => ({
      url: p.url,
      path: p.path,
      title: p.title,
      description: p.description,
    }))
    await fs.writeJson(paths.inputSitemap, sitemap, { spaces: 2 })
    ui.success(`sitemap.json`)

    // 4. meta.json (per-page meta tags)
    const meta: Record<string, unknown> = {}
    result.pages.forEach(p => {
      meta[p.path] = {
        title: p.title,
        description: p.description,
        og: p.meta?.ogImage,
        ...p.meta,
      }
    })
    await fs.writeJson(paths.inputMeta, meta, { spaces: 2 })
    ui.success(`meta.json`)

    // 5. redirects.txt (mapa starych URL do nowych — wstępnie 1:1)
    const redirects = result.pages.map(p => `${p.path} ${p.path} 200`).join('\n')
    await fs.writeFile(paths.inputRedirects, redirects + '\n', 'utf-8')
    ui.success(`redirects.txt`)

    // 6. images/ dir
    await fs.ensureDir(paths.inputImages)
    ui.success(`images/ (dir created)`)

    ui.banner(`Done. ${result.pages.length} pages scraped to ${path.relative(PATHS.root, paths.input)}`)
  },
})

function buildContentMd(result: { source_url: string; scraped_at: string; pages: Array<{ url: string; path: string; title?: string; markdown: string }> }): string {
  const header = `# Scraped content

> **Source:** ${result.source_url}
> **Scraped at:** ${result.scraped_at}
> **Pages:** ${result.pages.length}

---

`

  const body = result.pages
    .map(p => {
      const pageHeader = `## ${p.path}${p.title ? ` — ${p.title}` : ''}\n\n> URL: ${p.url}\n\n`
      return pageHeader + (p.markdown || '_(brak treści)_') + '\n\n---\n'
    })
    .join('\n')

  return header + body
}
