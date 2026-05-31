# Reguły treści — TREŚĆ 1:1

> Ten plik AI czyta przed dotknięciem JAKIEJKOLWIEK treści projektu.
> Pełne uzasadnienie i edge case'y: `docs/04-CONTENT-RULES.md`.

---

## Zasada nadrzędna

**Treść z `projects/<...>/<slug>/00-input/content.md` jest święta.**
**Kopiuj 1:1 — łącznie z literówkami, dziwną interpunkcją, kolejnością akapitów.**

## Wyjątki — TYLKO za pozwoleniem

Treść WOLNO zmieniać wyłącznie gdy w `00-input/brief.md` znajduje się:

```
ZMIEŃ: "<dokładny stary tekst>" -> "<dokładny nowy tekst>"
DODAJ: <gdzie/sekcja> <treść>
USUŃ: "<dokładny tekst do usunięcia>"
PRZENIEŚ: "<tekst>" z <sekcja A> do <sekcja B>
```

LUB gdy ja (Dawid) w sesji powiem "zmień X na Y" — wtedy odnotuj w `DECISIONS.md`.

## Czego NIE WOLNO bez pozwolenia

- ❌ Skracać/przepisywać akapitów dla "lepszego flow"
- ❌ Tłumaczyć branżowych zwrotów na "prostszy język"
- ❌ Zmieniać kolejności argumentów na liście
- ❌ Zmieniać nazw produktów, cen, danych kontaktowych
- ❌ Dodawać wypełniaczy ("Witamy!", "Zapraszamy!")
- ❌ Generować nowych nagłówków sekcji
- ❌ Wpychać słów kluczowych dla SEO w tekst
- ❌ Tłumaczyć cytatów/opinii na "ładniejszy" język
- ❌ Zmieniać liczb mnogich w sloganie
- ❌ Poprawiać literówek w tekście marketingowym

### Wyjątek od literówek

WOLNO poprawić TYLKO ewidentne błędy w:
- Stopce (dane kontaktowe)
- Etykietach przycisków ("Skontatuj się" → "Skontaktuj się")
- Etykietach formularzy ("Imie" → "Imię")

Każdą poprawkę odnotuj w `DECISIONS.md`.

## Co WOLNO zawsze

- ✅ Strukturę wizualną (layout, hierarchia, kolory, typografia)
- ✅ Animacje, hover, micro-interakcje
- ✅ Liczbę sekcji wizualnych (1 długa → 3 karty) jeśli treść ta sama
- ✅ Optymalizować obrazy (WebP/AVIF, lazy)
- ✅ Dodawać/zmieniać alt-texty (a11y, nie treść)
- ✅ Zmieniać znaczniki HTML semantycznie (`<div>` → `<article>`)
- ✅ Generować nowe meta tagi SEO — ale wymień w `DECISIONS.md`
- ✅ Generować JSON-LD strukturalne dane
- ✅ Generować sitemap.xml, robots.txt
- ✅ Restrukturyzować URL-e — pod warunkiem że dodajesz 301 redirect

## Format briefu — przykład

```markdown
# Brief: Warsztat Kowalski

## Klient
- Imię: Jan Kowalski
- Email: jan@warsztat.pl
- Telefon: +48 600 100 200

## Cel
Odświeżenie strony, treść 1:1, nowoczesny design.

## Zmiany w treści
ZMIEŃ: "Działamy od 2015" -> "Działamy od 2010"
USUŃ: cała sekcja "Promocje letnie 2023"
DODAJ: w stopce link do Facebook

## Brak zmian poza powyższym — reszta treści 1:1.

## Dane techniczne
- Domena: warsztat-kowalski.pl
- Email do formularzy: jan@warsztat.pl
- Google Maps: https://maps.google.com/?q=...
```

## Egzekwowanie

AI ma OBOWIĄZEK:

1. Przeczytać ten plik PRZED dotknięciem treści
2. Przeczytać `00-input/brief.md` PRZED dotknięciem treści
3. Jeśli wykryje zmianę poza listą ZMIEŃ/DODAJ/USUŃ — **zatrzymać się i zapytać**
4. Po projekcie zrobić diff treści starej vs nowej, wpisać w `DECISIONS.md`

**To jest twarda granica. Łamanie = krytyczny błąd projektu.**
