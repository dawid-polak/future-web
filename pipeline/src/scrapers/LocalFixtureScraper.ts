import fs from 'fs-extra'
import path from 'node:path'
import type { Scraper, ScrapeOptions } from './Scraper.js'
import type { ScrapeResult } from '../types.js'
import { ScrapeResultSchema } from '../types.js'
import { PATHS } from '../lib/paths.js'

/**
 * Scraper czytający pre-generated ScrapeResult z pliku JSON (fixture).
 * Używany w testach E2E — pozwala odpalić pipeline bez prawdziwego Firecrawl.
 *
 * Path resolution:
 * - Absolutne ścieżki: użyte 1:1
 * - Relatywne: resolved względem ROOT repo (nie cwd)
 *
 * @example
 *   const scraper = new LocalFixtureScraper('fixtures/zatoka-gondoli-stara/scrape.json')
 *   const result = await scraper.crawl('https://zatokagondoli.pl/')
 */
export class LocalFixtureScraper implements Scraper {
  readonly name = 'local-fixture'

  constructor(private fixturePath: string) {}

  async scrapePage(_url: string, _opts?: ScrapeOptions): Promise<ScrapeResult> {
    return this.load()
  }

  async crawl(_url: string, _opts?: ScrapeOptions): Promise<ScrapeResult> {
    return this.load()
  }

  private async load(): Promise<ScrapeResult> {
    const absolutePath = path.isAbsolute(this.fixturePath)
      ? this.fixturePath
      : path.resolve(PATHS.root, this.fixturePath)

    if (!(await fs.pathExists(absolutePath))) {
      throw new Error(`Fixture not found: ${absolutePath}`)
    }
    const raw = await fs.readJson(absolutePath)
    return ScrapeResultSchema.parse(raw)
  }
}
