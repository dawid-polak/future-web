# Fixture: zatoka-gondoli-stara

Statyczny snapshot scraped-pre struktury zatokagondoli.pl użyty do testów E2E pipeline'u.

## Co zawiera

- `scrape.json` — wynik fikcyjnego scrapingu, format zgodny z `ScrapeResultSchema` z `pipeline/src/types.ts`. 7 podstron:
  - `/` (home)
  - `/kajaki`
  - `/motorowki` + 2 podstrony motorówek (Quicksilver, Mariah)
  - `/rowery-wodne`
  - `/kontakt`

## Użycie

```bash
pnpm fw new https://zatokagondoli.pl \
  --slug zatoka-gondoli-test \
  --fixture fixtures/zatoka-gondoli-stara/scrape.json \
  --mood warm \
  --primary teal
```

Pipeline pominie real Firecrawl, użyje tych danych. Wynik trafia do `projects/2026/05/zatoka-gondoli-test/`.

## Dlaczego to nie real scrape

Real scrape przez Firecrawl:
- Wymaga API key
- Idzie do internetu (zewnętrzny serwer)
- Cost (groszowy ale liczy się)
- Niedeterministyczny (treść strony może się zmienić)

Fixture daje deterministyczny, powtarzalny test bez tych problemów.

## Aktualizacja fixture

Gdyby Zatoka Gondoli realnie zmieniła stronę, aktualizujemy ten plik ręcznie. NIE robimy auto-refresh — fixture ma być stabilny baseline.
