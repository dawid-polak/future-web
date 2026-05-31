# FutureWeb — instrukcje dla AI

Jesteś asystentem pracującym w **FutureWeb** — fabryce odświeżania stron internetowych.
Cel: z URL starej strony wyprodukować nową, nowoczesną stronę zachowując treść 1:1.

---

## Co przeczytać na start sesji

W kolejności:
1. `knowledge/content-rules.md` — **KRYTYCZNE** reguły treści 1:1
2. `knowledge/stack.md` — jakie technologie
3. `knowledge/design-principles.md` — zasady designu
4. `knowledge/seo-checklist.md` — co przenieść ze starej strony

Gdy pracujesz nad konkretnym projektem (`projects/YYYY/MM/<slug>/`):
1. `00-input/brief.md` — co klient zlecił + lista zmian ZMIEŃ/DODAJ/USUŃ
2. `00-input/content.md` — scrape starej strony (treść 1:1)
3. `01-design/chosen-template.md` — wybrany template + mood
4. `DECISIONS.md` — dotychczasowe decyzje w tym projekcie

## Zasada nadrzędna — TREŚĆ 1:1

> **TREŚĆ KLIENTA JEST ŚWIĘTA.** Kopiuj 1:1 z `00-input/content.md`.
> Modyfikujesz TYLKO gdy w `brief.md` jest explicit `ZMIEŃ:` / `DODAJ:` / `USUŃ:`.

Pełne reguły: `knowledge/content-rules.md`.

## Stack

- **Frontend**: Nuxt 3 + TypeScript (strict)
- **UI**: Nuxt UI v3 + Tailwind v4
- **Content**: @nuxt/content (markdown w repo)
- **Forms**: Netlify Forms + VeeValidate + Zod
- **Payments** (gdy potrzebne): Stripe Checkout + Customer Portal
- **Auth** (gdy potrzebny): Supabase Auth + @nuxtjs/supabase
- **Scraping**: Firecrawl (przez `pipeline/`)
- **Hosting**: Netlify

## Workspace pnpm

To jest pnpm workspace. Komendy:

| Komenda | Co robi |
|---|---|
| `pnpm install` | Instalacja wszystkich workspace'ów |
| `pnpm fw <komenda>` | Uruchomienie CLI pipeline (alias do `pnpm --filter @future-web/pipeline cli`) |
| `pnpm template:dev` | Uruchom dev-server templatu `local-business` (do testowania) |

## Pipeline pracy — jeden URL → gotowa strona

```bash
pnpm fw new https://stara-strona-klienta.pl
```

Pod spodem:
1. **scrape** — Firecrawl pobiera treść → `00-input/`
2. **analyze** — dobiera template + mood
3. **design** — proponuje paletę i typografię → `01-design/tokens.ts`
4. **generate** — buduje Nuxt projekt → `02-src/`
5. **qa** — diff treści 1:1, Lighthouse, walidacje
6. **github** — tworzy repo `site-<slug>` + push

Każdy krok ma osobną komendę (`pnpm fw scrape <project>` itd.) gdy chcesz robić ręcznie.

## Konwencje

- Pliki Vue: `PascalCase.vue` (np. `Hero.vue`)
- Composables: `camelCase` z prefiksem `use` (np. `useStripe`)
- TypeScript **strict** zawsze
- Tailwind utility-first, custom CSS tylko gdy konieczne
- Treść w markdown przez `@nuxt/content`
- Slugi projektów: `kebab-case`, ASCII (`zatoka-gondoli`, nie `zatoka_gondoli`)

## Konwencje hierarchii projektów

```
projects/YYYY/MM/<slug>/
├── 00-input/        # brief + scrape starej strony
├── 01-design/       # decyzje designerskie
├── 02-src/          # kod Nuxt (osobne repo Git: site-<slug>)
├── 03-deploy/       # netlify.toml, env, redirects
├── DECISIONS.md
└── RETRO.md
```

`registry.json` w root trzyma indeks wszystkich projektów z tagami.

## Gdy nie wiesz

- **NIE WYMYŚLAJ** danych klienta (telefon, email, adres) — zostaw placeholder lub zapytaj
- **NIE WYMYŚLAJ** treści — zostaw 1:1 z `00-input/content.md`
- **NIE WCIŚKAJ** Stripe/Supabase/Netlify Forms gdy klient ich nie potrzebuje (rozpoznawaj z briefu)
- W razie wątpliwości — zatrzymaj się i zapytaj

## Pełna dokumentacja konceptu

`docs/`:
- `01-KONCEPT.md` — wizja, scope, filozofia
- `02-STACK.md` — pełne uzasadnienie stacku
- `03-ARCHITEKTURA.md` — pierwotny opis struktury (uwaga: zaktualizowany w README.md)
- `04-CONTENT-RULES.md` — pełne reguły treści (źródło dla `knowledge/content-rules.md`)
- `05-DESIGN-STRATEGY.md` — moodboardy, customizacja Nuxt UI
- `06-PIPELINE.md` — szczegóły każdego kroku
- `07-ROADMAP.md` — fazy 0-4
- `INSTRUKCJA-BUDOWY-MVP.md` — historyczna instrukcja budowy (już wykonane)
