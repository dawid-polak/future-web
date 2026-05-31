# 06 — Pipeline pracy nad projektem

Ten dokument opisuje **proces krok po kroku** od momentu otrzymania zlecenia do go-live.
Każdy krok ma **wejście**, **artefakt wyjściowy** i **kryterium gotowości**.

W MVP (faza 0) wszystkie kroki wykonujemy **ręcznie z AI**. W fazie 2 część kroków będzie wywoływana jednym promptem.
W fazie 3 — `refresh <url>` zrobi wszystko (z checkpointami).

---

## Mapa pipeline'u

```
[Brief klienta]
       │
       ▼
[KROK 0] Setup projektu     ──►  02-projects/YYYY-MM-slug/ utworzone
       │
       ▼
[KROK 1] Scrape             ──►  00-input/content.md, sitemap.json, meta.json, images/
       │
       ▼
[KROK 2] Analiza + template ──►  01-design/chosen-template.md
       │
       ▼
[KROK 3] Design proposal    ──►  01-design/tokens.ts, moodboard.md
       │
       ▼
[KROK 4] Generate           ──►  02-src/ (działający Nuxt projekt)
       │
       ▼
[KROK 5] QA + check 1:1     ──►  zatwierdzony preview + DECISIONS.md
       │
       ▼
[KROK 6] Deploy             ──►  Netlify live + 301 redirects + domena
       │
       ▼
[KROK 7] Retro              ──►  RETRO.md wypełnione
```

---

## KROK 0 — Setup projektu

**Wejście**: brief od klienta (mail / rozmowa) + URL starej strony.

**Co robię**:

1. Kopiuję `_TEMPLATE_PROJECT/` jako nowy projekt:
   ```bash
   cp -r 02-projects/_TEMPLATE_PROJECT 02-projects/2026-05-warsztat-kowalski
   ```
2. Tworzę symlink w `03-active/`:
   ```bash
   ln -s ../02-projects/2026-05-warsztat-kowalski 03-active/warsztat-kowalski
   ```
3. Wypełniam `00-input/brief.md` z treścią od klienta — **w formacie z [04-CONTENT-RULES.md](04-CONTENT-RULES.md)**. Sekcje ZMIEŃ/DODAJ/USUŃ są obowiązkowe (nawet jeśli puste).

**Artefakty wyjściowe**:
- `02-projects/2026-05-warsztat-kowalski/00-input/brief.md` (wypełniony)
- Pusty szkielet pozostałych plików/folderów

**Kryterium gotowości**: brief jest kompletny — mam URL starej strony, dane kontaktowe, listę zmian (lub jawne "brak zmian"), wybraną domenę.

---

## KROK 1 — Scrape treści

**Wejście**: URL starej strony w `00-input/brief.md`.

**Co robię** (instrukcja dla AI w `99-pipeline/01-scrape.md`):

1. Wywołuję Firecrawl API z parametrami:
   - `formats: ['markdown', 'links', 'screenshot']`
   - `crawl: true, maxDepth: 3` (dla strony do 10 podstron wystarcza)
2. Output zapisuję do:
   - `00-input/content.md` — cała treść w markdown (każda podstrona jako sekcja `## /url`)
   - `00-input/sitemap.json` — struktura URL → tytuł → opis
   - `00-input/meta.json` — meta tags (title, description, OG) per podstrona
   - `00-input/redirects.txt` — lista starych URL-i (do późniejszego 301 redirect mappingu)
   - `00-input/images/` — pobrane obrazy z nazwami `{slug}-{n}.{ext}`
3. Sprawdzam ręcznie czy:
   - Wszystkie podstrony są w `content.md`.
   - Nie brakuje treści z lazy-loaded sekcji.
   - Obrazy są pobrane i zoptymalizowane (lub przynajmniej dostępne).
4. Jeśli Firecrawl coś przepuścił — fallback **Playwright** dla konkretnej podstrony.

**Artefakty wyjściowe**: kompletny `00-input/`.

**Kryterium gotowości**: mogę pokazać klientowi `content.md` i powiedzieć "to jest treść którą wyciągnąłem, czy zgadza się z tym co masz na stronie?".

---

## KROK 2 — Analiza i dobór template'u

**Wejście**: `00-input/content.md` + brief + (na razie) ludzka decyzja.

**Co robi AI** (instrukcja w `99-pipeline/02-analyze-match-template.md`):

1. Czyta `content.md` + `brief.md`.
2. Klasyfikuje branżę klienta (lokalna usługa? saas? portfolio? blog?).
3. Klasyfikuje skalę (ile podstron, czy jest blog, czy są płatności).
4. Proponuje template z `01-templates/` + mood z [05-DESIGN-STRATEGY.md](05-DESIGN-STRATEGY.md).
5. Uzasadnia wybór 2–3 zdaniami.
6. Wypisuje co z briefu wymaga dodatkowych komponentów spoza template'u (np. "klient chce booking online — template nie ma, trzeba dodać").

**Artefakty wyjściowe**: `01-design/chosen-template.md` w formacie:

```markdown
# Wybór template'u

## Wybrany template
`local-services`

## Mood
`bold`

## Uzasadnienie
Warsztat samochodowy w segmencie B2C. Treść akcentuje szybkość, doświadczenie, męskie skojarzenia.
Template `local-services` ma idealnie dopasowane sekcje (usługi, cennik, kontakt, opinie).
Mood `bold` lepiej oddaje charakter branży niż domyślny `trustworthy`.

## Override tokens (wstępny zarys)
- primary: red (zamiast blue)
- fontHeading: Oswald (zamiast Manrope)
- mood: bold

## Komponenty spoza template'u
- BookingForm — klient prosi o moduł rezerwacji terminu. Zbuduję custom, na bazie Stripe Checkout (jeśli płatność) lub samego Netlify Forms (jeśli tylko zapytanie).
```

**Kryterium gotowości**: ja (Dawid) akceptuję wybór template'u i mood. Jeśli zmieniam — modyfikujemy `chosen-template.md`.

---

## KROK 3 — Propozycja designu

**Wejście**: zatwierdzony `chosen-template.md`.

**Co robi AI** (instrukcja w `99-pipeline/03-design-proposal.md`):

1. Na bazie wybranego template'u + tokens generuje **moodboard**: 5–8 linków do referencyjnych stron z `00-knowledge/inspirations/` lub świeżych przykładów (Awwwards, Land-book, SiteInspire).
2. Generuje **paletę kolorów** finalną:
   - primary HEX
   - accent HEX
   - neutral scale (50 → 950)
   - success / warning / error / info
3. Wybiera **fonty finalne** z Google Fonts.
4. Definiuje **typography scale** w jednostkach rem.
5. Wybiera **radius, shadow, spacing tokens**.
6. Wszystko zapisuje w `01-design/tokens.ts`.

**Artefakty wyjściowe**:
- `01-design/tokens.ts` (gotowy do importu w Nuxt projekcie)
- `01-design/moodboard.md` (linki + screeny)

**Kryterium gotowości**: ja akceptuję paletę i fonty. Mogę poprosić o iterację ("daj 3 warianty palety, wybiorę"). Po akceptacji — locked.

---

## KROK 4 — Generate

**Wejście**: `01-design/tokens.ts` + `00-input/content.md` + `chosen-template.md`.

**Co robi AI** (instrukcja w `99-pipeline/04-generate.md`):

1. Kopiuje `01-templates/local-services/` do `02-src/` projektu.
2. Wstawia `01-design/tokens.ts` w odpowiednie miejsce (`app.config.ts`, `tailwind.config.ts`).
3. Generuje content collections w `02-src/content/`:
   - `content/index.md` — strona główna
   - `content/uslugi/[slug].md` — pojedyncze usługi
   - `content/o-nas.md`, `content/kontakt.md`
   - `content/blog/[slug].md` (jeśli klient miał blog)
4. Treść wstawiana **1:1** z `00-input/content.md`, z uwzględnieniem ZMIEŃ/DODAJ/USUŃ z briefu.
5. Konfiguruje meta tagi (`useSeoMeta`) z `00-input/meta.json`.
6. Wstawia obrazy z `00-input/images/` do `02-src/public/images/` z optymalizacją @nuxt/image.
7. Konfiguruje Netlify Forms dla formularza kontaktowego.
8. Konfiguruje Stripe Checkout (jeśli płatności w briefie).
9. Generuje JSON-LD LocalBusiness w `02-src/composables/useStructuredData.ts`.
10. Generuje sitemap.xml i robots.txt.
11. Robi `npm install` i `npm run dev` — sprawdza czy działa.

**Artefakty wyjściowe**: w pełni działający projekt Nuxt 3 w `02-src/`.

**Kryterium gotowości**: `npm run dev` startuje bez błędów, główna strona ładuje się na `localhost:3000`.

---

## KROK 5 — QA + check treści 1:1

**Wejście**: gotowy `02-src/`.

**Co robi AI** (instrukcja w `99-pipeline/05-qa-checklist.md`):

1. **Diff treści**: porównuje treść w `02-src/content/` z `00-input/content.md`. Wynik: lista różnic, każda oznaczona "wynika z ZMIEŃ/DODAJ/USUŃ w briefie" LUB "niezamierzone, do poprawy".
2. **Lighthouse run** lokalny — performance, a11y, SEO, best practices.
3. **Sprawdza checklistę**:
   - [ ] Wszystkie podstrony ze starej strony są obecne (lub mają 301 redirect).
   - [ ] Meta tags `<title>`, `<description>` są na każdej stronie.
   - [ ] OG image + Twitter Cards.
   - [ ] Favicon + manifest.
   - [ ] 404 i 500 customowe strony.
   - [ ] Sitemap.xml dostępny.
   - [ ] Formularz kontaktowy działa (test wysyłki w dev).
   - [ ] JSON-LD LocalBusiness obecny.
   - [ ] Wszystkie obrazy mają alt.
   - [ ] Hierarchia headings poprawna.
   - [ ] Cookie banner (TYLKO jeśli używamy cookies — Plausible nie używa).
   - [ ] Mobile responsywność (testy na 375 / 768 / 1280).
4. Wypełnia `DECISIONS.md` z listą wszystkich decyzji odstających od defaultu.

**Artefakty wyjściowe**: raport QA + zaktualizowany `DECISIONS.md`.

**Kryterium gotowości**: ja przechodzę przez stronę w przeglądarce, klikam wszystkie linki, wypełniam formularz, testuję na mobile. **Akceptuję** lub zlecam poprawki.

---

## KROK 6 — Deploy

**Wejście**: zatwierdzony `02-src/`.

**Co robi AI** (instrukcja w `99-pipeline/06-deploy.md`):

1. Generuje `03-deploy/netlify.toml` z konfiguracją:
   - build command: `npm run build`
   - publish: `dist`
   - environment variables (placeholdery — prawdziwe wartości ja ustawiam w Netlify UI)
   - `[[redirects]]` z `00-input/redirects.txt` (mapowanie starych URL → nowych)
2. Generuje `03-deploy/env.example` z listą wymaganych zmiennych.
3. Generuje `03-deploy/domain.md` z instrukcją podpięcia domeny (DNS records dla Netlify).
4. Generuje `03-deploy/deploy-checklist.md` — checklist pre-flight:
   - [ ] Repo na GitHub utworzone.
   - [ ] Netlify połączone z repo.
   - [ ] Env vars w Netlify ustawione.
   - [ ] Stripe webhook skonfigurowany (jeśli płatności).
   - [ ] Supabase project utworzony (jeśli auth).
   - [ ] DNS records dodane.
   - [ ] SSL certificate aktywny.
   - [ ] Stara strona kierowana na nowy serwer (lub 301 z głównej domeny).
   - [ ] Submisja sitemap.xml do Google Search Console.

**Co robię ja**:
1. Pushuję `02-src/` do nowego repo GitHub.
2. Łączę z Netlify, ustawiam env vars.
3. Podpinam domenę.
4. Sprawdzam wszystko z `deploy-checklist.md`.
5. Wysyłam klientowi link.

**Artefakty wyjściowe**: strona live na docelowej domenie.

**Kryterium gotowości**: strona dostępna pod docelową domeną, formularz działa (testowa wysyłka dochodzi), 301 redirects ze starych URL-i działają.

---

## KROK 7 — Retro

**Wejście**: ukończony projekt + tydzień–dwa "życia" strony.

**Co robię**:

1. Wypełniam `RETRO.md`:
   - Co poszło dobrze (template pasował? scrape działał?).
   - Co poszło źle (manualne poprawki których AI nie zrobiło, błędne decyzje).
   - Co dodałbym/zmieniłbym w `00-knowledge/` / `01-templates/` na podstawie tego projektu.
   - Czas spędzony (faktyczny vs zakładany).
2. Implementuję usprawnienia w `00-knowledge/` lub `01-templates/` jeśli zauważam wzorzec.
3. Jeśli klient zgłasza feedback po wdrożeniu — zapisuję w `RETRO.md` sekcja "Post-launch feedback".

**Artefakty wyjściowe**: wypełniony `RETRO.md`.

**Kryterium gotowości**: po 2 tygodniach od go-live wracam i finalizuję retro. To jest **paliwo** dla kolejnych projektów.

---

## Czas trwania per projekt (cel docelowy)

| Krok | Czas (faza 0) | Czas (faza 3) |
|---|---|---|
| 0 — Setup | 15 min | 1 min |
| 1 — Scrape | 30 min | 5 min |
| 2 — Analiza + template | 30 min | 5 min |
| 3 — Design proposal | 60 min | 10 min |
| 4 — Generate | 2–3 h | 15 min |
| 5 — QA + 1:1 check | 60 min | 30 min |
| 6 — Deploy | 60 min | 15 min |
| 7 — Retro | 30 min | 30 min |
| **Razem** | **~7 h** | **~2 h** |

Przy 30 stronach / mc: faza 0 to ~210h/mc (niewykonalne solo), faza 3 to ~60h/mc (realne).

Stąd waga automatyzacji — bez niej system nie skaluje się do 20–30/mc.
