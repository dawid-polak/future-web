# FutureWeb — fabryka odświeżeń stron internetowych

> Status: **koncept zatwierdzony, MVP do zbudowania**
> Data utworzenia konceptu: 2026-05-23
> Właściciel: Dawid Polak

---

## O co tu chodzi w jednym akapicie

FutureWeb to **system do powtarzalnego odświeżania istniejących stron internetowych z pomocą AI**. Nie buduję stron od zera — pobieram treść z obecnej strony klienta, zachowuję ją 1:1, dobieram pasujący template, generuję nowoczesny kod i wdrażam. Cel docelowy: **20–30 odświeżeń miesięcznie, finalnie wywoływanych jedną komendą**. Stack: Nuxt 3 + TypeScript, Nuxt UI, Tailwind, Netlify Forms, Stripe Checkout, Supabase Auth (gdy panel), Firecrawl (scraping), Netlify (deploy).

## Jak czytać te dokumenty

Pliki są ponumerowane — przejdź po kolei:

1. **[01-KONCEPT.md](01-KONCEPT.md)** — wizja i scope. Zacznij tutaj jeśli wracasz po czasie.
2. **[02-STACK.md](02-STACK.md)** — finalne wybory technologii z uzasadnieniem.
3. **[03-ARCHITEKTURA.md](03-ARCHITEKTURA.md)** — struktura folderów którą zbudujemy.
4. **[04-CONTENT-RULES.md](04-CONTENT-RULES.md)** — reguły zachowania treści 1:1. Najważniejszy plik operacyjny.
5. **[05-DESIGN-STRATEGY.md](05-DESIGN-STRATEGY.md)** — jak zapewnić różnorodność designu mimo wspólnej biblioteki UI.
6. **[06-PIPELINE.md](06-PIPELINE.md)** — proces krok po kroku: scrape → analyze → generate → deploy.
7. **[07-ROADMAP.md](07-ROADMAP.md)** — etapy ewolucji od ręcznego pipeline'u do "jednej komendy".
8. **[INSTRUKCJA-BUDOWY-MVP.md](INSTRUKCJA-BUDOWY-MVP.md)** — konkretna instrukcja dla AI: jak zbudować fundament (fazę 0) tego systemu.

## Status: gdzie jesteśmy

- Koncept: **DOMKNIĘTY** (2026-05-23)
- Stack: **WYBRANY**
- Architektura folderów: **ZAPROJEKTOWANA**
- Pierwszy template (`local-services`): **DO ZBUDOWANIA**
- Pierwszy pipeline (`scrape → generate`): **DO ZBUDOWANIA**
- Pierwsza realna realizacja: **OCZEKUJE**

## Co dalej

Otwórz **[INSTRUKCJA-BUDOWY-MVP.md](INSTRUKCJA-BUDOWY-MVP.md)** i rozpocznij budowę fazy 0 (fundamenty + pierwszy template). Realne uruchomienie pipeline'u nastąpi dopiero gdy ten fundament istnieje.

## Otwarte pytania na przyszłość

Te tematy świadomie zostawiamy na później, po pierwszych 3–5 zrealizowanych projektach:

- Czy 1 template (`local-services`) wystarczy, czy potrzebujemy wariantów (medical, automotive)?
- Czy automatyzować "dopasowanie template'u do strony" przez AI, czy zostawić ręczny wybór?
- Czy budować własny moduł billingowy klientów (faktury, abonamenty), czy korzystać z zewnętrznych?
- Czy onboarding klienta (przyjęcie briefu, akceptacja, podpis) zautomatyzować, czy zostawić w mailu?
- Jakie narzędzie do versioning'u template'ów (semver? changelog per template?) — gdy update'ujemy template, jak chronić stare projekty przed regresjami?
