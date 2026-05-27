# Instrukcja budowy MVP (faza 0)

> Ten plik jest **instrukcją wykonawczą** — dla mnie z AI lub dla AI samodzielnie.
> Zakłada że pozostałe dokumenty (`01–07`) zostały już przeczytane i zatwierdzone.
> Celem jest zbudowanie **fundamentu systemu** — struktura folderów + pierwszy template + pierwsza komenda pipeline'u.

---

## Kontekst dla AI (gdy zaczynasz pracę nad budową)

Jesteś asystentem budującym **FutureWeb** — system do powtarzalnego odświeżania stron internetowych dla 20–30 klientów miesięcznie.

Przed jakąkolwiek pracą **przeczytaj w kolejności**:
1. `/Users/davidpl/Desktop/FutureWeb/README.md`
2. `/Users/davidpl/Desktop/FutureWeb/01-KONCEPT.md`
3. `/Users/davidpl/Desktop/FutureWeb/02-STACK.md`
4. `/Users/davidpl/Desktop/FutureWeb/03-ARCHITEKTURA.md`
5. `/Users/davidpl/Desktop/FutureWeb/04-CONTENT-RULES.md`
6. `/Users/davidpl/Desktop/FutureWeb/05-DESIGN-STRATEGY.md`
7. `/Users/davidpl/Desktop/FutureWeb/06-PIPELINE.md`
8. `/Users/davidpl/Desktop/FutureWeb/07-ROADMAP.md`

Bez tego nie będziesz znać kontekstu.

---

## Cel fazy 0

Zbudować **fundament** systemu, na którym potem można realizować realne projekty klientów.

Po zakończeniu fazy 0 musi być spełnione:

- [ ] Pełna struktura folderów z [03-ARCHITEKTURA.md](03-ARCHITEKTURA.md) istnieje na dysku.
- [ ] `CLAUDE.md` w root jest gotowy — instrukcje globalne dla AI.
- [ ] `00-knowledge/` jest wypełnione (wszystkie playbooks, content-rules, design-principles).
- [ ] `01-templates/local-services/` to **działający Nuxt 3 projekt** który startuje `npm run dev`.
- [ ] `02-projects/_TEMPLATE_PROJECT/` istnieje jako ślepak.
- [ ] `99-pipeline/01-scrape.md` zawiera działającą instrukcję wywołania Firecrawl.

---

## Plan budowy — 6 zadań

### Zadanie 1 — Struktura folderów (30 min)

**Co zrobić**: utworzyć całą hierarchię folderów z `03-ARCHITEKTURA.md`, z pustymi plikami `.md` zawierającymi tylko nagłówek i TOC.

**Komendy**:
```bash
cd /Users/davidpl/Desktop/FutureWeb

# 00-knowledge
mkdir -p 00-knowledge/playbooks
mkdir -p 00-knowledge/inspirations/2026-Q2/{hero-sections,typography,color-palettes,micro-interactions}
mkdir -p 00-knowledge/inspirations/ARCHIVE

# 01-templates
mkdir -p 01-templates/_shared/{components,composables,content-schemas}

# 02-projects
mkdir -p 02-projects/_TEMPLATE_PROJECT/{00-input/images,01-design,02-src,03-deploy}

# 03-active
mkdir -p 03-active

# 99-pipeline
mkdir -p 99-pipeline
```

**Sprawdzenie**: `tree -L 3 -I 'node_modules'` pokazuje strukturę zgodną z [03-ARCHITEKTURA.md](03-ARCHITEKTURA.md).

---

### Zadanie 2 — CLAUDE.md w root (15 min)

**Co zrobić**: utworzyć `/Users/davidpl/Desktop/FutureWeb/CLAUDE.md` z instrukcjami globalnymi.

**Zawartość pliku** (gotowy szablon):

```markdown
# FutureWeb — instrukcje dla AI

Jesteś asystentem pracującym w **FutureWeb** — systemie do odświeżania stron internetowych.

## Co przeczytać na start każdej sesji

W kolejności:
1. `00-knowledge/stack.md` — jakie technologie używamy
2. `00-knowledge/content-rules.md` — REGUŁY TREŚCI (KRYTYCZNE)
3. `00-knowledge/design-principles.md` — zasady designu
4. `00-knowledge/seo-checklist.md` — SEO

Gdy pracujesz nad konkretnym projektem:
1. `02-projects/<projekt>/00-input/brief.md` — co klient zlecił
2. `02-projects/<projekt>/01-design/chosen-template.md` — jaki template
3. `02-projects/<projekt>/DECISIONS.md` — dotychczasowe decyzje

## Zasada nadrzędna

**TREŚĆ KLIENTA JEST 1:1.** Modyfikujesz tylko gdy w `brief.md` jest explicit ZMIEŃ/DODAJ/USUŃ.
Pełne reguły: `00-knowledge/content-rules.md`.

## Stack

- Nuxt 3 + TypeScript
- Nuxt UI v3 + Tailwind v4
- @nuxt/content
- Netlify Forms + Stripe Checkout + Supabase Auth (gdy panel)
- Hosting: Netlify
- Scraping: Firecrawl

## Konwencje

- Pliki Vue: PascalCase (np. `HeroSection.vue`).
- Composables: camelCase z prefiksem `use` (np. `useStripe`).
- Treść w markdown, składnik `@nuxt/content`.
- TypeScript strict mode zawsze.
- Tailwind utility-first, custom CSS tylko gdy konieczny.

## Pipeline pracy

1. Setup projektu (kopia `_TEMPLATE_PROJECT/`)
2. Scrape (Firecrawl → `00-input/`)
3. Analiza + dobór template'u → `01-design/chosen-template.md`
4. Design proposal → `01-design/tokens.ts`
5. Generate kod → `02-src/`
6. QA + check treści 1:1
7. Deploy → Netlify

Pełen opis: `06-PIPELINE.md` w root.

## Gdy nie wiesz

- **NIE WYMYŚLAJ** danych klienta (telefon, email, adres) — zapytaj.
- **NIE WYMYŚLAJ** treści — zostaw 1:1 z `00-input/content.md`.
- **NIE WYMYŚLAJ** decyzji designerskich poza zakresem template'u — zapytaj.
- W razie wątpliwości — zatrzymaj się i zapytaj Dawida.

## Co dalej

Pełne dokumenty konceptu w root projektu:
- README.md, 01-KONCEPT.md, 02-STACK.md, 03-ARCHITEKTURA.md, 04-CONTENT-RULES.md, 05-DESIGN-STRATEGY.md, 06-PIPELINE.md, 07-ROADMAP.md
```

**Sprawdzenie**: plik istnieje, ma poprawny markdown.

---

### Zadanie 3 — Wypełnienie 00-knowledge/ (2h)

Stwórz następujące pliki w `00-knowledge/`:

#### 3.1. `00-knowledge/stack.md`
Skrócona wersja `02-STACK.md` — tabela stacku + lista "obligatoryjne w każdym projekcie".

#### 3.2. `00-knowledge/content-rules.md`
**Kopia 1:1 z `04-CONTENT-RULES.md` w root** (lub link/import jeśli AI obsługuje).

#### 3.3. `00-knowledge/design-principles.md`
Skrócona wersja `05-DESIGN-STRATEGY.md` — sekcje: typografia, kolory, spacing, custom vs Nuxt UI, moody.

#### 3.4. `00-knowledge/seo-checklist.md`
Lista wszystkich SEO-elementów do przeniesienia ze starej strony:
- Meta tags (title, description, OG, Twitter Cards)
- Sitemap.xml + robots.txt
- 301 redirects (mapa stary URL → nowy URL)
- JSON-LD strukturalne dane
- Canonical URLs
- hreflang (gdy wielojęzyczna)
- Submisja do Google Search Console

#### 3.5. `00-knowledge/nuxt-ui-customization.md`
Konkretne snippety jak override'ować Nuxt UI v3:
- `app.config.ts` z tokens
- Tailwind v4 `@theme` block
- Per-component override
- Kiedy Nuxt UI a kiedy custom (tabela z [05-DESIGN-STRATEGY.md](05-DESIGN-STRATEGY.md))

#### 3.6. `00-knowledge/playbooks/nuxt-setup.md`
Krok po kroku jak bootstrapować nowy projekt:
```bash
pnpm dlx nuxi@latest init <project-name>
cd <project-name>
pnpm install
pnpm add @nuxt/ui @nuxt/content @nuxt/image @vueuse/nuxt
pnpm add -D @nuxtjs/tailwindcss eslint @nuxt/eslint
# ... pełen setup
```

#### 3.7. `00-knowledge/playbooks/stripe-checkout.md`
Standardowa integracja Stripe Checkout:
- Server route w `server/api/stripe/checkout.post.ts`
- Webhook handler w `server/api/stripe/webhook.post.ts`
- Frontend: button → POST do checkout → redirect.
- Env vars: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.

#### 3.8. `00-knowledge/playbooks/stripe-customer-portal.md`
Generowanie linku do Customer Portal — short.

#### 3.9. `00-knowledge/playbooks/supabase-auth.md`
Setup `@nuxtjs/supabase`, login/logout/signup flows, middleware ochrony stron.

#### 3.10. `00-knowledge/playbooks/netlify-forms.md`
Jak skonfigurować formularz z `data-netlify="true"`, jak walidować przez VeeValidate, jak obsłużyć po stronie Netlify.

#### 3.11. `00-knowledge/playbooks/netlify-deploy.md`
`netlify.toml` config, environment variables, build settings, redirects, headers (security).

#### 3.12. `00-knowledge/playbooks/firecrawl-scrape.md`
**Kompletny przykład skryptu** w Node.js wywołującego Firecrawl API i zapisującego output w strukturze `00-input/`. **Ten skrypt będzie bazą dla kroku 1 pipeline'u.**

#### 3.13. `00-knowledge/playbooks/seo-migration.md`
Procedura migracji SEO:
- Eksport meta tags ze starej strony.
- Generowanie nowych meta z zachowaniem keywords.
- Mapowanie URL-i + 301 redirects.
- JSON-LD per typ strony.

#### 3.14. `00-knowledge/inspirations/INBOX.md`
Pusty plik z TOC:
```markdown
# Inspirations INBOX

> Szybkie wrzutki linków i screenshotów do późniejszego przesegregowania.

## 2026-05-23
- (puste — dodawaj kolejne tutaj)
```

---

### Zadanie 4 — Template `local-services` (najwięcej roboty — 4–6h)

**To jest najtrudniejsza część fazy 0.** Buduj jak prawdziwy projekt Nuxt 3.

#### 4.1. Bootstrap

```bash
cd /Users/davidpl/Desktop/FutureWeb/01-templates
pnpm dlx nuxi@latest init local-services
cd local-services
pnpm install
pnpm add @nuxt/ui @nuxt/content @nuxt/image @vueuse/nuxt
pnpm add @vee-validate/nuxt zod
pnpm add -D @nuxt/eslint prettier
```

#### 4.2. Konfiguracja

- `nuxt.config.ts` — wszystkie moduły, ssr: true, site config.
- `app.config.ts` — Nuxt UI tokens (import z `design-tokens.ts`).
- `tailwind.config.ts` — paleta domyślna (blue/amber/slate).
- `design-tokens.ts` — eksport defaultu template'u (mood: trustworthy).

#### 4.3. Struktura

```
01-templates/local-services/
├── components/
│   ├── Hero.vue
│   ├── ServicesList.vue
│   ├── ServiceDetail.vue
│   ├── Pricing.vue
│   ├── Testimonials.vue
│   ├── ContactSection.vue
│   ├── ContactForm.vue
│   ├── MapEmbed.vue
│   ├── Header.vue
│   └── Footer.vue
├── pages/
│   ├── index.vue
│   ├── uslugi/
│   │   ├── index.vue
│   │   └── [slug].vue
│   ├── o-nas.vue
│   ├── kontakt.vue
│   ├── blog/
│   │   ├── index.vue
│   │   └── [slug].vue
│   └── [...slug].vue                 # 404 catch-all
├── content/
│   ├── index.md                      # przykładowa treść
│   ├── uslugi/
│   │   ├── _slug-1.md
│   │   └── _slug-2.md
│   ├── o-nas.md
│   └── kontakt.md
├── public/
│   ├── images/                       # placeholdery
│   ├── favicon.ico
│   └── robots.txt
├── server/
│   └── routes/
│       └── sitemap.xml.ts            # dynamic sitemap
├── composables/
│   ├── useStructuredData.ts          # JSON-LD LocalBusiness
│   └── useSeo.ts
└── ...
```

#### 4.4. Komponenty — minimalne wymagania

Każdy komponent musi:
- Być pisany w `<script setup lang="ts">`.
- Używać Nuxt UI dla buttonów/inputów/modali.
- Akceptować propsy typowane przez TypeScript interface.
- Być responsywny (mobile-first).
- Mieć alt-text na obrazach.
- Działać bez JavaScriptu (SSR-friendly).

#### 4.5. Testy ręczne

Po zbudowaniu:
```bash
pnpm dev
```

Sprawdzić w przeglądarce:
- [ ] Strona główna renderuje się.
- [ ] Nawigacja działa do wszystkich podstron.
- [ ] Formularz kontaktowy waliduje (test wysyłki w dev — Netlify Forms nie zadziała lokalnie, ale walidacja musi).
- [ ] Mobile responsywność (DevTools → 375px).
- [ ] Lighthouse > 90 we wszystkich kategoriach.

#### 4.6. README templatu

`01-templates/local-services/README.md`:
- Dla kogo (lokalne usługi B2C).
- Jakie sekcje.
- Jak override'ować tokens per projekt.
- Jakie warianty/moody pasują.
- Co dodać/usunąć w typowym customize.

---

### Zadanie 5 — `_TEMPLATE_PROJECT/` ślepak (30 min)

W `02-projects/_TEMPLATE_PROJECT/` utwórz:

#### 5.1. `00-input/brief.md`
Szablon briefu w formacie z [04-CONTENT-RULES.md](04-CONTENT-RULES.md) — wszystkie sekcje, puste pola do wypełnienia.

#### 5.2. `00-input/content.md`
Pusty plik z komentarzem: "Tu trafia output Firecrawl po kroku 1 pipeline'u".

#### 5.3. `00-input/sitemap.json`, `meta.json`, `redirects.txt`
Puste szablony JSON / TXT.

#### 5.4. `01-design/chosen-template.md`
Szablon z sekcjami: Wybrany template, Mood, Uzasadnienie, Override tokens, Komponenty spoza template'u.

#### 5.5. `01-design/tokens.ts`
Szablon TypeScript importujący z bazy template'u.

#### 5.6. `01-design/moodboard.md`
Pusty plik z TOC.

#### 5.7. `02-src/.gitkeep`
Pusty (kod trafia po kroku 4 pipeline'u).

#### 5.8. `03-deploy/netlify.toml`
Szablon netlify.toml z placeholderami.

#### 5.9. `03-deploy/env.example`
Lista wymaganych env vars.

#### 5.10. `03-deploy/domain.md`, `deploy-checklist.md`
Szablony.

#### 5.11. `DECISIONS.md`
Szablon z TOC: Decyzje techniczne, Decyzje designerskie, Decyzje treściowe, Konflikty z klientem.

#### 5.12. `RETRO.md`
Szablon z TOC: Co poszło dobrze, Co poszło źle, Co dodać do knowledge base, Post-launch feedback.

---

### Zadanie 6 — Pierwsza komenda pipeline'u: scrape (1h)

#### 6.1. `99-pipeline/README.md`
Mapa pipeline'u z [06-PIPELINE.md](06-PIPELINE.md), kolejność kroków, artefakty.

#### 6.2. `99-pipeline/01-scrape.md`
**Instrukcja dla AI** + **wykonywalny skrypt**.

Treść instrukcji:
- Wejście: URL starej strony z `brief.md`.
- Co robisz: wywołujesz Firecrawl API, zapisujesz output w strukturę `00-input/`.
- Co dokładnie zapisujesz: content.md, sitemap.json, meta.json, redirects.txt, images/.
- Jak weryfikujesz: lista podstron z sitemap.json zgadza się z briefem.
- Jak dawić błędy: jeśli Firecrawl nie pokrył sekcji — fallback Playwright (link do `playbooks/firecrawl-scrape.md`).

Treść skryptu (`99-pipeline/scripts/scrape.ts`):
```typescript
// Skeleton — wypełnić w trakcie budowy
import FirecrawlApp from '@mendable/firecrawl-js'
import fs from 'node:fs/promises'
import path from 'node:path'

const projectName = process.argv[2]
const url = process.argv[3]
// ... wywołanie Firecrawl + zapis do 02-projects/<projectName>/00-input/
```

#### 6.3. Pozostałe pliki `02-`, `03-`, `04-`, `05-`, `06-` w `99-pipeline/`
**W fazie 0 NIE wypełniamy szczegółowo** — same szablony z TOC. Wypełnimy gdy będziemy je naprawdę używać przy pierwszych projektach.

---

## Kolejność pracy

1. **Zadanie 1** (struktura) — 30 min
2. **Zadanie 2** (CLAUDE.md) — 15 min
3. **Zadanie 5** (ślepak `_TEMPLATE_PROJECT`) — 30 min
4. **Zadanie 3** (00-knowledge) — 2h, ale w 2–3 sesjach
5. **Zadanie 4** (template `local-services`) — 4–6h, w 2–3 sesjach
6. **Zadanie 6** (komenda scrape) — 1h

**Razem**: ~8–10h pracy. Realnie w 4–5 dni roboczych po 2h.

## Po zakończeniu fazy 0

1. Próbny przejazd pipeline'u na **fikcyjnym URL** (np. własna stara strona / strona znajomego). Sprawdzenie czy:
   - Scrape działa.
   - Mogę otworzyć `local-services` lokalnie.
   - Kopiowanie `_TEMPLATE_PROJECT/` daje sensowny start.
2. Aktualizacja `README.md` w root — zmiana statusu na "MVP gotowe, pierwszy projekt w toku".
3. Komunikat dla mnie (Dawida): "Faza 0 zakończona. Co poszło lekko / co było trudne / co dopisać do knowledge base?".

## Jeśli utkniesz

- W zadaniach 1–2, 5–6 — proste mechaniczne kroki, nie powinno być blokerów.
- W zadaniu 3 — content-heavy, możesz potrzebować iteracji "wyrzuć draft, ja przeczytam".
- W zadaniu 4 — najtrudniejsze. **Postaw lekki MVP**: 3 strony zamiast 8, 2 paleta zamiast 3, podstawowe komponenty bez wodotrysków. Lepiej skończyć MVP i poprawiać niż utknąć na perfekcji template'u.

**Zasada Pareto**: 80% wartości daje 20% pracy. Template który ma działający Hero + Services + Contact jest WYSTARCZAJĄCY na start. Reszta dorobi się w pierwszych projektach.

---

## Co NIE robimy w fazie 0

- Nie pracujemy nad **kolejnymi template'ami** (saas, portfolio, blog) — jeden `local-services` wystarczy.
- Nie pracujemy nad **automatyzacją kroków 2–6 pipeline'u** — to faza 2.
- Nie pracujemy nad **billingiem / onboardingiem klienta** — faza 4.
- Nie budujemy **żadnego frontu dla mnie samego** (dashboard projektów) — `ls -la 02-projects/` wystarczy.

**Faza 0 = fundament + jeden klocek + jedna komenda. Nic więcej.**
