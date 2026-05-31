# Playbook: Firecrawl scraping

## Setup

```bash
# w pipeline/
pnpm add @mendable/firecrawl-js
```

`.env.local` (root FutureWeb):
```
FIRECRAWL_API_KEY=fc-...
```

## Użycie (TypeScript)

```ts
import FirecrawlApp from '@mendable/firecrawl-js'

const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY })

// Single page
const result = await app.scrapeUrl('https://example.com', {
  formats: ['markdown', 'html', 'links'],
  onlyMainContent: true,
})

// Multi-page crawl
const crawlResult = await app.crawlUrl('https://example.com', {
  limit: 20,
  scrapeOptions: {
    formats: ['markdown', 'links'],
    onlyMainContent: true,
  },
})
```

## Output → struktura `00-input/`

Firecrawl zwraca array obiektów per podstrona. Mapujemy na:

```
00-input/
├── content.md          # wszystkie podstrony, każda jako sekcja `## /url`
├── sitemap.json        # [{ url, title, description, links: [] }]
├── meta.json           # { "/": { title, description, og }, ... }
├── redirects.txt       # lista starych URL-i
└── images/             # pobrane obrazy (osobnym fetchem)
```

## content.md — format

```markdown
# {Nazwa firmy}

> Scraped from https://stara-strona.pl on 2026-05-31
> Pages: 7

---

## / (Strona główna)

{markdown z home}

---

## /uslugi

{markdown z usług}

---

## /kontakt

{markdown z kontaktu}
```

## Pułapki

- **JS-rendered content**: Firecrawl używa Playwright pod spodem, więc renderuje JS. Ale **lazy-loaded** obrazy mogą umknąć — dodaj `waitFor: 2000` w opcjach.
- **Limity**: free tier ma limity per minutę. Dla dużej strony użyj `crawlUrl` (kolejkowane) zamiast wielu `scrapeUrl`.
- **Cookies / consent banners**: zazwyczaj Firecrawl je omija, ale czasem treść jest za nimi. Sprawdź output.
- **Login-gated content**: użyj `actions: [{ type: 'wait', milliseconds: 1000 }, { type: 'click', selector: '...' }]` lub fallback Playwright ręcznie.

## Fallback Playwright

Gdy Firecrawl nie wystarczy:

```ts
import { chromium } from 'playwright'
import { Readability } from '@mozilla/readability'

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(url, { waitUntil: 'networkidle' })
const html = await page.content()
// parse z Readability → markdown przez turndown
```

W MVP używamy tylko Firecrawl. Playwright dopisujemy w fazie 2 jako alternatywna implementacja `Scraper` interfejsu.

## Kosztorys

- ~$0.01/strona (Firecrawl)
- Przy projekcie 10 podstron: ~$0.10
- Przy 30 projektach/mc × 10 podstron: ~$3/mc

Akceptowalne. Cloud Crawl4AI w przyszłości może być tańsze (jak wyjdzie z bety).
