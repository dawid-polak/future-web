import type { ScrapeResult } from '../types.js'

/**
 * Abstrakcyjny interfejs scrapera.
 * Pozwala zamieniać implementację (Firecrawl, Playwright, manual)
 * bez zmiany reszty pipeline.
 */
export interface ScrapeOptions {
  /** Maksymalna liczba podstron do pobrania */
  maxPages?: number
  /** Czy renderować JS (true = Playwright pod spodem) */
  renderJs?: boolean
  /** Wait time po załadowaniu strony (lazy load handling) */
  waitMs?: number
  /** Czy pobierać tylko main content (bez nav/footer) */
  onlyMainContent?: boolean
}

export interface Scraper {
  readonly name: string

  /**
   * Scrape jednej strony.
   */
  scrapePage(url: string, opts?: ScrapeOptions): Promise<ScrapeResult>

  /**
   * Crawl wielu podstron tej samej domeny.
   */
  crawl(url: string, opts?: ScrapeOptions): Promise<ScrapeResult>
}
