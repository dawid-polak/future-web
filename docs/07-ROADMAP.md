# 07 — Roadmap

Mapa drogowa od dziś do "jednej komendy".
**Każdy etap kończy się konkretnym artefaktem.**

---

## Etap 0 — Fundamenty (faza obecna)

**Cel**: zbudować szkielet systemu zanim weźmiemy pierwszy realny projekt.

**Czas**: ~1 tydzień intensywnej pracy.

**Zakres**:
1. Utworzenie pełnej struktury folderów z [03-ARCHITEKTURA.md](03-ARCHITEKTURA.md).
2. Wypełnienie `00-knowledge/` — wszystkie playbooks, content-rules, design-principles, seo-checklist.
3. Stworzenie `CLAUDE.md` w root z linkami i instrukcjami startowymi.
4. Zbudowanie **PIERWSZEGO TEMPLATE'U**: `01-templates/local-services/` — działający Nuxt 3 projekt z 5 stronami i 3 wariantami palet.
5. Stworzenie `_TEMPLATE_PROJECT/` jako ślepak do kopiowania.
6. Napisanie pierwszej komendy: `99-pipeline/01-scrape.md` z działającym wywołaniem Firecrawl.

**Definicja "gotowe":**
- Mogę skopiować `_TEMPLATE_PROJECT/`, wpisać URL klienta, odpalić scrape — i mam content.
- Mogę otworzyć `01-templates/local-services/` w przeglądarce i zobaczyć działającą stronę.
- AI czytając `CLAUDE.md` rozumie projekt na tyle by zaproponować kolejny krok.

**Następnik**: pierwszy realny projekt klienta.

---

## Etap 1 — Pierwsze 3–5 projektów (pipeline ręczny)

**Cel**: przejść pełny pipeline RĘCZNIE dla 3–5 prawdziwych klientów. Zebrać dane.

**Czas**: ~6–8 tygodni.

**Zakres**:
- Każdy projekt wykonuję krok po kroku z [06-PIPELINE.md](06-PIPELINE.md).
- Po każdym kroku zapisuję co działało / co wymagało ręcznej interwencji.
- Po projekcie wypełniam `RETRO.md`.
- Co tydzień przegląd: jakie wzorce się powtarzają? Co dopisać do `00-knowledge/`?

**Definicja "gotowe":**
- 3–5 stron na produkcji.
- 3–5 wypełnionych `RETRO.md`.
- Lista "powtarzających się manualnych poprawek" z których wynika co automatyzować dalej.
- Możliwe: 1–2 nowe template'y dodane (jeśli `local-services` nie pokrył wszystkiego).

**Następnik**: półautomatyzacja kroków pipeline'u.

---

## Etap 2 — Półautomatyzacja (komendy per krok)

**Cel**: każdy krok pipeline'u wywoływany jedną komendą / promptem.

**Czas**: ~6–10 tygodni (równolegle z bieżącymi projektami).

**Zakres**:
- Krok 1 (scrape) → komenda `pnpm fw:scrape <url>` → wypełnia `00-input/`.
- Krok 2 (analyze + match) → prompt do Claude Code w VS Code: "przeczytaj 00-input, zaproponuj template + mood, wypełnij chosen-template.md".
- Krok 3 (design proposal) → analogicznie, prompt zwraca `tokens.ts` + `moodboard.md`.
- Krok 4 (generate) → komenda `pnpm fw:generate` → kopiuje template + wstawia treść + wstawia tokens.
- Krok 5 (QA) → komenda `pnpm fw:qa` → uruchamia Lighthouse + diff treści + checklistę.
- Krok 6 (deploy) → komenda `pnpm fw:deploy` → push do GitHub + trigger Netlify.

**Po każdym kroku ja akceptuję lub poprawiam.**

**Stack potrzebny**:
- Skrypt CLI w Node.js / TypeScript w `99-pipeline/cli/`.
- Możliwe: integracja z Claude Code SDK dla kroków AI-owych.

**Definicja "gotowe":**
- Czas per projekt spadł z ~7h do ~3–4h.
- Pipeline jest udokumentowany jako sekwencja komend.
- Mam log z 10+ projektów żeby wiedzieć gdzie AI błądzi.

**Następnik**: jedna komenda end-to-end.

---

## Etap 3 — Jedna komenda

**Cel**: `pnpm fw:refresh <url> --brief brief.md --template auto --deploy`.

**Czas**: ~8–12 tygodni od początku etapu 2.

**Zakres**:
- Orchestrator który łączy wszystkie kroki etapu 2 w sekwencję.
- Checkpoint po kroku 2 (template selection), 3 (design proposal), 5 (QA) — gdzie ja akceptuję / odrzucam.
- Możliwość pominięcia checkpointów flagą `--auto` (dla projektów które ufam).
- Logging do `02-projects/<projekt>/pipeline.log` — pełen ślad co się działo.
- Rollback jeśli coś pójdzie nie tak (cofnij się do ostatniego checkpointu).

**Stack potrzebny**:
- Orchestrator w Node/TS (możliwe: oparty o LangGraph lub własna state machine).
- Wykorzystanie Claude Code SDK / Claude Agent SDK dla AI-decyzji w środku flow.

**Definicja "gotowe":**
- Mogę uruchomić jedną komendę, przejść 3 checkpointy, dostać stronę na produkcji.
- Czas per projekt: ~2h (z czego 90% to czas oczekiwania na build/deploy, nie moja praca).

**Następnik**: utrzymanie + skalowanie.

---

## Etap 4 — Utrzymanie i skalowanie (post-MVP)

**Cel**: 20–30 stron/mc bez wzrostu czasu mojej pracy.

**Zakres**:
- Versioning template'ów — semver + changelog. Update template'u nie ma psuć starych projektów.
- Biblioteka template'ów rozszerzona o 4–6 typów.
- Onboarding klienta — prosty formularz (Tally / Typeform) gdzie klient sam podaje URL + brief, output trafia do `00-input/brief.md`.
- Billing — automatyczna faktura po deploy (Stripe Invoicing).
- Monitoring postdeploy — UptimeRobot / Better Uptime per projekt.
- Custom domains pipeline — automatyczne podpięcie DNS przez Netlify API.

**Definicja "gotowe":**
- 25+ stron/mc realnie wdrażane.
- Czas mojej pracy per projekt: 1–1.5h (głównie komunikacja z klientem + akceptacje, nie technika).
- System jest na tyle stabilny że mogę pojechać na 2-tygodniowy urlop i wrócić bez katastrof.

---

## Sygnały że jestem gotowy przejść do następnego etapu

### Etap 0 → 1
- Pełna struktura folderów istnieje.
- Template `local-services` działa lokalnie (npm run dev).
- Mogę "udać" pierwszy projekt na próbnym URL i przejść pipeline ręcznie.

### Etap 1 → 2
- Zrobiłem 3–5 prawdziwych projektów.
- Każdy ma `RETRO.md`.
- Zaczynam zauważać że wykonuję te same ręczne kroki "skopiuj X, wstaw Y" — to jest sygnał do automatyzacji.

### Etap 2 → 3
- 10+ projektów za sobą.
- Komendy etapu 2 działają stabilnie.
- Każda iteracja AI jest wystarczająco dobra by w 80% przejść bez moich poprawek.

### Etap 3 → 4
- Jedna komenda działa end-to-end.
- 5+ projektów przeszło "auto-mode" bez incydentu.
- Wąskim gardłem jestem JA (decyzje biznesowe, komunikacja), nie system.

---

## Czego NIE planuję na razie

Świadomie odsuwam te tematy, żeby nie rozpraszać uwagi w MVP:

- **Multi-tenant dashboard dla klientów** — klient nie ma panelu w naszym systemie.
- **CMS dla klientów** — klient nie edytuje.
- **Marketing własny FutureWeb** — to wewnętrzne narzędzie, nie produkt.
- **A/B testing template'ów** — nie ma sensu przy małych volume'ach per projekt.
- **i18n na poziomie systemu** — projekty PL na razie wystarczą.
- **Wsparcie nie-Nuxt stacku** — Nuxt jako wybór jest twardy.

Wracają na stół po przekroczeniu 30 stron/mc.
