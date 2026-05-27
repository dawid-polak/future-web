# 03 — Architektura folderów

## Pełna struktura

```
~/Desktop/FutureWeb/
│
├── CLAUDE.md                          # root — instrukcje globalne dla AI (czytane przy każdej sesji)
├── README.md                          # dla mnie — overview, status, jak czytać dokumenty
│
├── 00-knowledge/                      # "MÓZG" — trwała wiedza, ładowana w każdej sesji
│   ├── stack.md                       # kopia/skrót 02-STACK.md w wersji dla AI
│   ├── design-principles.md           # typografia, spacing, hierarchia, kontrast
│   ├── content-rules.md               # treść 1:1 — reguły operacyjne (źródło: 04-CONTENT-RULES.md)
│   ├── seo-checklist.md               # co przenieść ze starej strony (meta, redirects, JSON-LD)
│   ├── nuxt-ui-customization.md       # jak różnicować mimo wspólnej biblioteki UI
│   ├── playbooks/                     # gotowe instrukcje dla powtarzalnych zadań
│   │   ├── nuxt-setup.md              # bootstrap projektu Nuxt 3 z naszymi defaultami
│   │   ├── stripe-checkout.md         # standardowa integracja Stripe Checkout
│   │   ├── stripe-customer-portal.md  # link do Customer Portal
│   │   ├── supabase-auth.md           # gdy potrzebny panel użytkownika
│   │   ├── netlify-forms.md           # formularze kontaktowe
│   │   ├── netlify-deploy.md          # deploy, env vars, redirects
│   │   ├── firecrawl-scrape.md        # jak pobrać starą stronę
│   │   └── seo-migration.md           # 301 redirects, meta, sitemap
│   └── inspirations/
│       ├── INBOX.md                   # szybkie wrzutki: linki, screeny do przetrawienia później
│       ├── 2026-Q2/
│       │   ├── hero-sections/
│       │   ├── typography/
│       │   ├── color-palettes/
│       │   └── micro-interactions/
│       └── ARCHIVE/                   # stare inspiracje, do referencji
│
├── 01-templates/                      # KLOCKI — działający kod, gotowe Nuxt projekty
│   ├── README.md                      # spis template'ów, kiedy którego użyć
│   ├── _shared/                       # współdzielone elementy między template'ami
│   │   ├── components/                # generic: ContactForm, CookieBanner, Footer
│   │   ├── composables/               # generic: useStripe, useSeo
│   │   └── content-schemas/           # Zod schemas dla content collections
│   └── local-services/                # PIERWSZY TEMPLATE (MVP)
│       ├── README.md                  # dla kogo, struktura, jak używać
│       ├── nuxt.config.ts
│       ├── app.config.ts              # Nuxt UI tokens per template
│       ├── tailwind.config.ts         # paleta domyślna template'u
│       ├── design-tokens.ts           # tokens importowane do app.config
│       ├── components/
│       │   ├── Hero.vue
│       │   ├── ServicesList.vue
│       │   ├── ServiceDetail.vue
│       │   ├── Pricing.vue
│       │   ├── Testimonials.vue
│       │   ├── ContactSection.vue
│       │   ├── MapEmbed.vue
│       │   └── BookingCTA.vue
│       ├── pages/
│       │   ├── index.vue              # strona główna
│       │   ├── uslugi/
│       │   │   ├── index.vue
│       │   │   └── [slug].vue
│       │   ├── o-nas.vue
│       │   ├── kontakt.vue
│       │   └── blog/                  # opcjonalnie
│       │       ├── index.vue
│       │       └── [slug].vue
│       ├── content/                   # przykładowa zawartość (placeholder)
│       ├── public/
│       └── ...                        # reszta Nuxt projektu
│
├── 02-projects/                       # REALIZACJE — instancje konkretnych klientów
│   ├── README.md                      # jak czytać projekt, gdzie szukać czego
│   ├── _TEMPLATE_PROJECT/             # ślepak — kopiujesz przy starcie nowego
│   │   ├── 00-input/
│   │   │   ├── brief.md               # NOTATKI: cel, zmiany "ZMIEŃ/DODAJ/USUŃ", dane kontaktowe klienta
│   │   │   ├── content.md             # output Firecrawl, treść 1:1
│   │   │   ├── sitemap.json           # struktura URL starej strony
│   │   │   ├── meta.json              # title, description, OG dla każdej strony
│   │   │   ├── redirects.txt          # mapa stary URL → nowy URL
│   │   │   └── images/                # zdjęcia ze starej strony
│   │   ├── 01-design/
│   │   │   ├── chosen-template.md     # wybrany template + dlaczego
│   │   │   ├── tokens.ts              # override per projekt (paleta, font)
│   │   │   ├── moodboard.md           # linki/screeny inspiracji per ten projekt
│   │   │   └── decisions.md           # decyzje designerskie podjęte w trakcie
│   │   ├── 02-src/                    # tu mieszka kod (LUB plik LINK_TO_REPO.md z linkiem do GitHub)
│   │   ├── 03-deploy/
│   │   │   ├── netlify.toml
│   │   │   ├── env.example
│   │   │   ├── domain.md              # jaka domena, gdzie kupiona, DNS
│   │   │   └── deploy-checklist.md    # przedlot przed go-live
│   │   ├── DECISIONS.md               # log decyzji "dlaczego zrobiłem tak"
│   │   └── RETRO.md                   # post-mortem — uzupełniany po go-live
│   │
│   └── 2026-05-EXAMPLE-klient/        # przykład nazwy katalogu: YYYY-MM-slug
│
├── 03-active/                         # SYMLINKI do projektów aktualnie w pracy
│   └── README.md                      # "tu trzymam ln -s do 02-projects/... w pracy"
│
└── 99-pipeline/                       # KOMENDY — instrukcje dla AI per krok pipeline'u
    ├── README.md                      # mapa pipeline'u, kolejność, artefakty
    ├── 01-scrape.md                   # krok: pobierz starą stronę → 00-input/
    ├── 02-analyze-match-template.md   # krok: zanalizuj content + dobierz template
    ├── 03-design-proposal.md          # krok: zaproponuj paletę, typografię, moodboard
    ├── 04-generate.md                 # krok: wygeneruj kod Nuxt z template + treści
    ├── 05-qa-checklist.md             # krok: lokalne preview + sprawdzenie 1:1 treści
    └── 06-deploy.md                   # krok: deploy na Netlify + DNS + go-live
```

## Logika numerów

Numerki w nazwach folderów **wymuszają kolejność czytania i myślenia**:

| Numer | Znaczenie |
|---|---|
| `00-` | Fundament — wiedza, którą AI czyta NAJPIERW |
| `01-` | Bloki budulcowe — działające template'y |
| `02-` | Realizacje — instancje powstałe z 00 + 01 |
| `03-` | Aktualnie w pracy — fokus |
| `99-` | Komendy/skrypty — narzędzia operacyjne, czytane gdy potrzebne |

W projektach (`02-projects/<nazwa>/`):

| Numer | Znaczenie |
|---|---|
| `00-input/` | Wejście — co dostaliśmy od klienta + scrape |
| `01-design/` | Decyzje designerskie |
| `02-src/` | Kod |
| `03-deploy/` | Wyjście — konfiguracja go-live |

Tej kolejności AI nie wolno zmieniać. To gwarantuje że projekty z 2026-05 i 2027-03 mają identyczną strukturę i można je porównywać.

## Konwencja nazw projektów

`02-projects/YYYY-MM-slug-klienta/`

Przykłady:
- `2026-05-warsztat-kowalski`
- `2026-05-kosmetyczka-anna`
- `2026-06-prawnik-nowak`

Powody:
- Sortowanie chronologiczne w `ls`.
- Identyfikator natychmiast czytelny.
- Slug ASCII (bez polskich znaków, bez spacji) dla kompatybilności z gitem/CLI.

## Co gdzie LĄDUJE — szybka mapa

| Sytuacja | Gdzie zapisać |
|---|---|
| Klient daje mi brief mailem | `02-projects/<projekt>/00-input/brief.md` |
| Firecrawl pobrał stronę | `02-projects/<projekt>/00-input/content.md` |
| Wybrałem template "local-services" dla tego klienta | `02-projects/<projekt>/01-design/chosen-template.md` |
| Klient wysyła nowe logo | `02-projects/<projekt>/00-input/images/` |
| Znalazłem fajny hero na Awwwards | `00-knowledge/inspirations/INBOX.md` (link + screen) |
| Po projekcie zauważyłem że template ma bug | `01-templates/local-services/` (fix) + `02-projects/<projekt>/RETRO.md` (notatka) |
| Wymyśliłem regułę "zawsze dodaj JSON-LD LocalBusiness" | `00-knowledge/playbooks/seo-migration.md` |
| Klient zmienił zdanie, chce zmienić sekcję | `02-projects/<projekt>/00-input/brief.md` (dopisz ZMIEŃ: …) |

## Czego NIGDY nie ma w tej strukturze

- Plików z hasłami, kluczami API, sekretami. Sekrety idą do `.env.local` (gitignored) lub do menedżera haseł.
- Plików `node_modules/`, `.nuxt/`, `dist/` w gicie.
- Notatek osobistych klientów (typu numery telefonów, dane do faktury) — to do osobnego systemu (CRM/notatnik).
- Treści które klient sam może edytować — bo nie ma takiej opcji w tym modelu (klient nie edytuje).

## Co z gitem

- `~/Desktop/FutureWeb/` jako **całość NIE musi być w gicie** (decyzja: jeszcze do podjęcia).
- Każdy projekt w `02-projects/<nazwa>/02-src/` to **osobne repo GitHub** (klient ma dostęp tylko do swojego).
- `01-templates/<template>/` mogą być osobnymi repo (versioning template'ów).
- `00-knowledge/` i `99-pipeline/` to wiedza prywatna — gdy zacznę gita, prywatne repo.

Pytanie do podjęcia po fazie 0: czy `00-knowledge/` + `99-pipeline/` + `01-templates/` jako **jedno** prywatne repo, czy każde osobno. Argument za jednym: AI łatwiej operuje w jednym checkout. Argument za osobnymi: niezależne wersjonowanie.

## Plik `_TEMPLATE_PROJECT/` — kluczowy szczegół

To **wzorzec** który kopiuję na start KAŻDEGO nowego projektu:

```bash
cp -r 02-projects/_TEMPLATE_PROJECT 02-projects/2026-05-warsztat-kowalski
```

W środku — same szablony plików `.md` z TOC i pytaniami do odpowiedzenia. AI dostaje skopiowany folder z pustymi polami i wie co wypełnić.
