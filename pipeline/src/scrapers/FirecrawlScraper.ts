import FirecrawlApp from '@mendable/firecrawl-js'
import type { Scraper, ScrapeOptions } from './Scraper.js'
import type { PageScraped, ScrapeResult } from '../types.js'
import { getEnv } from '../lib/env.js'

/**
 * Scraper oparty o Firecrawl API.
 * https://docs.firecrawl.dev
 */
export class FirecrawlScraper implements Scraper {
  readonly name = 'firecrawl'
  private client: FirecrawlApp

  constructor(apiKey?: string) {
    this.client = new FirecrawlApp({
      apiKey: apiKey ?? getEnv('FIRECRAWL_API_KEY'),
    })
  }

  async scrapePage(url: string, opts: ScrapeOptions = {}): Promise<ScrapeResult> {
    const result = await this.client.scrapeUrl(url, {
      formats: ['markdown', 'links'],
      onlyMainContent: opts.onlyMainContent ?? true,
      waitFor: opts.waitMs ?? 1500,
    })

    if (!result.success) {
      throw new Error(`Firecrawl scrape failed: ${result.error}`)
    }

    return {
      source_url: url,
      scraped_at: new Date().toISOString(),
      scraper: 'firecrawl',
      pages: [this.mapPage(url, result)],
    }
  }

  async crawl(url: string, opts: ScrapeOptions = {}): Promise<ScrapeResult> {
    const result = await this.client.crawlUrl(url, {
      limit: opts.maxPages ?? 30,
      scrapeOptions: {
        formats: ['markdown', 'links'],
        onlyMainContent: opts.onlyMainContent ?? true,
        waitFor: opts.waitMs ?? 1500,
      },
    })

    if (!result.success) {
      throw new Error(`Firecrawl crawl failed: ${result.error}`)
    }

    const pages: PageScraped[] = (result.data ?? []).map(item =>
      this.mapPage(item.metadata?.sourceURL ?? url, item)
    )

    return {
      source_url: url,
      scraped_at: new Date().toISOString(),
      scraper: 'firecrawl',
      pages,
    }
  }

  // ---- private helpers ----

  private mapPage(url: string, item: unknown): PageScraped {
    const i = item as {
      markdown?: string
      links?: string[]
      metadata?: {
        title?: string
        description?: string
        ogImage?: string
        sourceURL?: string
        [key: string]: unknown
      }
    }

    const sourceUrl = i.metadata?.sourceURL ?? url
    let path = '/'
    try {
      path = new URL(sourceUrl).pathname || '/'
    } catch {
      // ignore
    }

    return {
      url: sourceUrl,
      path,
      title: i.metadata?.title,
      description: i.metadata?.description,
      markdown: i.markdown ?? '',
      meta: i.metadata,
      links: i.links,
      images: [], // można rozszerzyć — Firecrawl zwraca img w markdown
    }
  }
}
