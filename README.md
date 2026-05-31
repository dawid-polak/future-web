# FutureWeb

> Fabryka odświeżeń stron internetowych. Wklej URL — dostań nowoczesną stronę.

## Quick start

```bash
# 1. Instalacja
pnpm install

# 2. Odpalenie pipeline'u na URL klienta
pnpm fw new https://stara-strona-klienta.pl

# 3. Wynik trafia do projects/YYYY/MM/<slug>/
```

## Co to robi

Pipeline `fw new <url>`:

1. **Scrape** — pobiera całą starą stronę przez Firecrawl, zapisuje content do `00-input/`
2. **Analyze** — dobiera template z `templates/` na podstawie branży klienta
3. **Design** — proponuje paletę, typografię, mood
4. **Generate** — buduje nową stronę Nuxt 3 z treścią 1:1 ze starej + nowoczesny design
5. **QA** — sprawdza treść 1:1, Lighthouse, walidacje
6. **GitHub** — tworzy osobne repo `site-<slug>` i pushuje kod

Deploy (Netlify) — na razie ręcznie, post-MVP.

## Komendy CLI

| Komenda | Co robi |
|---|---|
| `pnpm fw new <url>` | Pełen pipeline od URL do gotowego projektu |
| `pnpm fw scrape <project>` | Tylko scrape (jeśli chcesz robić kroki ręcznie) |
| `pnpm fw analyze <project>` | Tylko analiza + dobór template'u |
| `pnpm fw generate <project>` | Tylko generowanie kodu |
| `pnpm fw qa <project>` | Tylko QA / diff treści |
| `pnpm fw github <project>` | Tylko utworzenie repo + push |
| `pnpm fw list [--tag <tag>]` | Lista wszystkich projektów z registry |

## Struktura repo

```
FutureWeb/
├── docs/                  # dokumentacja konceptu (czytaj zaczynając od docs/01-KONCEPT.md)
├── knowledge/             # mózg dla AI (playbooks, content-rules)
├── templates/             # biblioteka template'ów Nuxt (local-business, …)
├── pipeline/              # kod CLI (TypeScript)
├── projects/              # generowane projekty (YYYY/MM/<slug>/)
├── fixtures/              # statyczne fixture do testów E2E
├── active/                # symlinki do projektów aktualnie w pracy
└── registry.json          # indeks wszystkich projektów
```

## Stack

Nuxt 3 + TypeScript · Nuxt UI v3 · Tailwind v4 · @nuxt/content · Netlify Forms · Stripe (gdy potrzeba) · Supabase Auth (gdy panel) · Firecrawl (scraping) · Netlify (deploy)

Szczegóły: [docs/02-STACK.md](docs/02-STACK.md)

## Dokumentacja konceptu

Pełny opis filozofii, decyzji, architektury i roadmapy:

- [docs/01-KONCEPT.md](docs/01-KONCEPT.md) — wizja, scope, filozofia
- [docs/02-STACK.md](docs/02-STACK.md) — wszystkie wybory technologiczne
- [docs/03-ARCHITEKTURA.md](docs/03-ARCHITEKTURA.md) — struktura folderów (uwaga: opisuje pierwotny układ — bieżący zaktualizowany w tym README)
- [docs/04-CONTENT-RULES.md](docs/04-CONTENT-RULES.md) — reguły zachowania treści 1:1
- [docs/05-DESIGN-STRATEGY.md](docs/05-DESIGN-STRATEGY.md) — strategia różnicowania designu
- [docs/06-PIPELINE.md](docs/06-PIPELINE.md) — kroki pipeline'u w szczegółach
- [docs/07-ROADMAP.md](docs/07-ROADMAP.md) — mapa drogowa do automatyzacji
- [docs/INSTRUKCJA-BUDOWY-MVP.md](docs/INSTRUKCJA-BUDOWY-MVP.md) — instrukcja budowy fazy 0 (historyczna)

## Wymagania

- Node.js 22 LTS
- pnpm 9+
- gh CLI (do tworzenia repo)
- Konto Firecrawl (klucz w `.env.local`)
- Konto GitHub (auth przez `gh auth login`)
